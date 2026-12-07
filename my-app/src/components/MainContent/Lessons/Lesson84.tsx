import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson84/1.png";
import img2 from "./images/lesson84/2.png";
import img3 from "./images/lesson84/3.png";
import img4 from "./images/lesson84/4.png";
import img5 from "./images/lesson84/5.png";
import img6 from "./images/lesson84/6.png";
import img7 from "./images/lesson84/7.png";
import img8 from "./images/lesson84/8.png";
import img9 from "./images/lesson84/9.png";
import img10 from "./images/lesson84/10.png";
import img11 from "./images/lesson84/11.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Оновлення підключення бекенду до MongoDB за іменем контейнера",
    description:
      "Замінюємо host.docker.internal у рядку mongoose.connect на ім'я контейнера бази даних — 'mongodb://mongodb:27017/course-goals'. Після перенесення контейнерів у спільну мережу goals-net бекенд зможе звертатися до БД напряму без прокидання порту 27017 на хост.",
    image: img1,
    alt: "Рядок підключення mongoose.connect із використанням імені контейнера mongodb",
  },
  {
    stepNumber: 2,
    title: "Перезбірка образу бекенду з новою конфігурацією мережі",
    description:
      "Переходимо у директорію backend та перезбираємо образ goals-node із оновленою адресою підключення до бази даних.",
    command: "sudo docker build -t goals-node .",
    image: img2,
    alt: "Перезбірка Docker-образу goals-node у папці backend",
  },
  {
    stepNumber: 3,
    title: "Запуск контейнера бекенду в мережі goals-net без публікації порту",
    description:
      "Запускаємо goals-backend із прапорцем --network goals-net (де вже працює контейнер mongodb). Оскільки порт 80 ще не опубліковано назовні, бекенд доступний лише всередині Docker-мережі.",
    command:
      "sudo docker run --name goals-backend --rm -d --network goals-net goals-node",
    image: img3,
    alt: "Запуск контейнера goals-backend у мережі goals-net",
  },
  {
    stepNumber: 4,
    title:
      "Спроба замінити localhost на ім'я контейнера goals-backend у фронтенді",
    description:
      "У коді React-додатку змінюємо URL запитів з http://localhost/goals на http://goals-backend/goals, припускаючи, що фронтенд звернеться до бекенду через мережу goals-net.",
    image: img4,
    alt: "Заміна localhost на goals-backend у fetch-запиті React",
  },
  {
    stepNumber: 5,
    title: "Помилка збірки через неправильну робочу директорію",
    description:
      "Під час запуску docker build всередині папки frontend/src отримуємо помилку 'open Dockerfile: no such file or directory', оскільки Dockerfile знаходиться на рівень вище — у корені папки frontend.",
    command: "sudo docker build -t goals-react .",
    image: img5,
    alt: "Помилка відсутності Dockerfile при запуску збірки з папки frontend/src",
  },
  {
    stepNumber: 6,
    title: "Запуск контейнера фронтенду у мережі goals-net",
    description:
      "Після збірки образу запускаємо контейнер goals-frontend у тій самій мережі --network goals-net та перевіряємо через docker ps, що всі три контейнери (goals-frontend, goals-backend, mongodb) активні.",
    command:
      "sudo docker run --name goals-frontend -it --rm -d --network goals-net goals-react",
    image: img6,
    alt: "Запуск контейнера goals-frontend у мережі goals-net",
  },
  {
    stepNumber: 7,
    title: "Помилка net::ERR_NAME_NOT_RESOLVED у консолі браузера",
    description:
      "Під час відкриття додатку браузер видає помилку net::ERR_NAME_NOT_RESOLVED для запиту до goals-backend/goals. Причина в тому, що React-код виконується безпосередньо в браузері користувача на хост-машині, а не всередині контейнера, тому браузер нічого не знає про внутрішній DNS мережі Docker.",
    image: img7,
    alt: "Помилка net::ERR_NAME_NOT_RESOLVED у консолі розробника браузера",
  },
  {
    stepNumber: 8,
    title: "Повернення адреси localhost для запитів із браузера",
    description:
      "Повертаємо http://localhost/goals у fetch-запитах фронтенду (для GET, POST та DELETE), оскільки клієнтська частина спілкується з API через мережу хост-машини.",
    image: img8,
    alt: "Повернення адреси http://localhost/goals у коді React",
  },
  {
    stepNumber: 9,
    title: "Перезбірка образу фронтенду з коректною адресою API",
    description:
      "Повертаємося у директорію frontend (де розташований Dockerfile) та заново збираємо образ goals-react.",
    command: "sudo docker build -t goals-react .",
    image: img9,
    alt: "Успішна перезбірка образу goals-react із кореневої папки frontend",
  },
  {
    stepNumber: 10,
    title: "Перезапуск фронтенду та бекенду з публікацією портів на хост",
    description:
      "Зупиняємо старий контейнер бекенду та перезапускаємо обидва сервіси з прокиданням портів на хост-машину: goals-frontend з -p 3000:3000 та goals-backend з -p 80:80 та --network goals-net (щоб бекенд продовжував спілкуватися з mongodb за іменем усередині мережі).",
    command:
      "sudo docker run --name goals-backend --rm -d --network goals-net -p 80:80 goals-node",
    image: img10,
    alt: "Перезапуск контейнерів з публікацією портів 80 та 3000",
  },
  {
    stepNumber: 11,
    title: "Перевірка повної працездатності додатку в браузері",
    description:
      "Відкриваємо інтерфейс Course Goals у браузері: сторінка успішно завантажується, з'єднується з API на порту 80 та зберігає нові цілі в контейнері MongoDB через внутрішню мережу Docker.",
    image: img11,
    alt: "Інтерфейс працюючого додатку Course Goals у браузері",
  },
];

const Lesson84: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 84. Об’єднання багатокомпонентного додатку в спільну мережу Docker
        (Networks)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми оптимізуємо мережеву взаємодію трирівневого додатку{" "}
        <strong>Course Goals</strong> (React + Node.js + MongoDB) за допомогою
        користувацької мережі <code>goals-net</code>. Головний акцент уроку —
        розуміння різниці між міжконтейнерною взаємодією на сервері (де працюють
        імена контейнерів усередині мережі Docker) та клієнтським кодом у
        браузері (який виконується на хост-машині й потребує опублікованих
        портів на <code>localhost</code>).
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> імена контейнерів у користувацькій мережі
        Docker (<code>--network goals-net</code>) працюють лише для взаємодії
        між самими контейнерами — наприклад, між <code>goals-backend</code> та{" "}
        <code>mongodb</code> (тому порт <code>27017</code> більше не потрібно
        публікувати назовні). Водночас код, що виконується в браузері
        користувача (React), працює поза межами Docker-мережі, тому для нього
        необхідно залишати <code>localhost</code> і прокидати порти{" "}
        <code>80:80</code> та <code>3000:3000</code>.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson84;
