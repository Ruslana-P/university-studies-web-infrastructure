import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson79/1.png";
import img2 from "./images/lesson79/2.png";
import img3 from "./images/lesson79/3.png";
import img4 from "./images/lesson79/4.png";
import img5 from "./images/lesson79/5.png";
import img6 from "./images/lesson79/6.png";
import img7 from "./images/lesson79/7.png";
import img8 from "./images/lesson79/8.png";
import img9 from "./images/lesson79/9.png";
import img10 from "./images/lesson79/10.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Огляд структури багатокомпонентного проєкту",
    description:
      "Перевіряємо директорію проєкту: вона розділена на дві окремі папки — backend (Node.js/Express API) та frontend (React-клієнт). Кожну частину разом із базою даних MongoDB ми будемо контейнеризувати окремо.",
    command: "ls",
    image: img1,
    alt: "Структура директорії проєкту з папками backend та frontend",
  },
  {
    stepNumber: 2,
    title: "Запуск контейнера бази даних MongoDB",
    description:
      "Розгортаємо базу даних MongoDB у фоновому режимі з прокиданням стандартного порту 27017 на хост-машину та перевіряємо його статус через docker ps.",
    command: "sudo docker run --name mongodb --rm -d -p 27017:27017 mongo",
    image: img2,
    alt: "Запуск контейнера mongodb та перевірка через docker ps",
  },
  {
    stepNumber: 3,
    title: "Створення Dockerfile для бекенд-сервісу",
    description:
      "Переходимо в папку backend та створюємо Dockerfile на базі образу node: копіюємо package.json, встановлюємо залежності, копіюємо вихідний код, відкриваємо порт 80 (EXPOSE 80) та задаємо запуск node app.js.",
    image: img3,
    alt: "Створення Dockerfile у директорії backend",
  },
  {
    stepNumber: 4,
    title:
      "Налаштування підключення бекенду до MongoDB через host.docker.internal",
    description:
      "Оновлюємо рядок підключення Mongoose у коді бекенду на 'mongodb://host.docker.internal:27017/course-goals', щоб контейнер Node.js міг підключитися до бази даних через прокинутий порт хост-машини.",
    image: img4,
    alt: "Оновлення рядка mongoose.connect із використанням host.docker.internal",
  },
  {
    stepNumber: 5,
    title: "Збірка Docker-образу для бекенду",
    description:
      "Збираємо образ бекенд-додатку з тегом goals-node на основі створеного Dockerfile.",
    command: "sudo docker build -t goals-node .",
    image: img5,
    alt: "Збірка образу goals-node у директорії backend",
  },
  {
    stepNumber: 6,
    title: "Тестовий запуск контейнера бекенду без публікації порту",
    description:
      "Запускаємо контейнер goals-backend у фоновому режимі. Він успішно підключається до MongoDB і працює, але порт 80 залишається ізольованим всередині Docker, тому браузер із хоста ще не може надсилати до нього запити.",
    command: "sudo docker run --name goals-backend --rm -d goals-node",
    image: img6,
    alt: "Запуск контейнера goals-backend без прапорця -p",
  },
  {
    stepNumber: 7,
    title: "Перезапуск бекенду з публікацією порту 80",
    description:
      "Зупиняємо попередній контейнер і запускаємо goals-backend заново з прапорцем -p 80:80, щоб React-додаток у браузері міг звертатися до API за адресою http://localhost/goals.",
    command: "sudo docker run --name goals-backend --rm -d -p 80:80 goals-node",
    image: img7,
    alt: "Запуск контейнера goals-backend із прокиданням порту 80:80",
  },
  {
    stepNumber: 8,
    title: "Збірка Docker-образу для фронтенду (React)",
    description:
      "Переходимо в папку frontend і збираємо образ клієнтської частини додатку з тегом goals-react.",
    command: "sudo docker build -t goals-react .",
    image: img8,
    alt: "Збірка образу goals-react у директорії frontend",
  },
  {
    stepNumber: 9,
    title: "Запуск контейнера фронтенду в інтерактивному режимі",
    description:
      "Запускаємо контейнер goals-frontend із прокиданням порту 3000:3000 та прапорцями -it (оскільки React dev-server потребує активного інтерактивного терміналу для роботи).",
    command:
      "sudo docker run --name goals-frontend --rm -d -p 3000:3000 -it goals-react",
    image: img9,
    alt: "Запуск контейнера goals-frontend на порту 3000",
  },
  {
    stepNumber: 10,
    title: "Перевірка всіх трьох запущених контейнерів додатку",
    description:
      "Виконуємо docker ps і переконуємося, що всі три частини системи — goals-backend (порт 80), goals-frontend (порт 3000) та mongodb (порт 27017) — одночасно працюють у власних контейнерах.",
    command: "sudo docker ps",
    image: img10,
    alt: "Список усіх трьох запущених контейнерів у виводі docker ps",
  },
];

const Lesson79: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 79. Контейнеризація багатокомпонентного додатку (React + Node.js +
        MongoDB)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розгортаємо повноцінний трирівневий вебдодаток для
        управління цілями курсу (<strong>Course Goals</strong>). Система
        складається з клієнтської частини на <strong>React</strong> (відображає,
        додає та видаляє цілі через запити до{" "}
        <code>http://localhost/goals</code>
        ), серверного REST API на <strong>Node.js / Express</strong> (обробляє
        маршрути <code>/goals</code>, налаштовує CORS і записує логи у файл{" "}
        <code>access.log</code>) та бази даних <strong>MongoDB</strong>. Ми
        послідовно пакуємо та запускаємо кожен із трьох сервісів у власному
        Docker-контейнері.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> для роботи багатокомпонентного додатку в
        Docker кожен сервіс (фронтенд, бекенд та база даних) ізолюється у
        власному контейнері з відповідним прокиданням портів (<code>-p</code>):{" "}
        <code>3000</code> для клієнта, <code>80</code> для API та{" "}
        <code>27017</code> для MongoDB. Особливістю запуску React-сервера
        розробки у контейнері є необхідність додавання прапорців{" "}
        <code>-it</code>, без яких процес завершується одразу після старту.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson79;
