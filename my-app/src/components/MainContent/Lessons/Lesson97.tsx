import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson97/1.png";
import img2 from "./images/lesson97/2.png";
import img3 from "./images/lesson97/3.png";
import img4 from "./images/lesson97/4.png";
import img5 from "./images/lesson97/5.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Опис сервісу backend у файлі docker-compose.yaml",
    description:
      "Додаємо конфігурацію сервісу backend: вказуємо шлях збірки build: ./backend, прокидання порту '80:80', підключення іменованого тому logs:/app/logs, bind mount ./backend:/app та анонімного тому /app/node_modules, посилання на файл змінних ./env/backend.env і залежність depends_on: mongodb.",
    image: img1,
    alt: "Конфігурація сервісу backend у файлі docker-compose.yaml",
  },
  {
    stepNumber: 2,
    title: "Створення файлу змінних середовища backend.env",
    description:
      "У директорії env створюємо файл backend.env та задаємо в ньому змінні MONGODB_USERNAME=max і MONGODB_PASSWORD=secret для підключення серверного додатку до захищеної бази даних.",
    image: img2,
    alt: "Редагування файлу backend.env із обліковими даними для MongoDB",
  },
  {
    stepNumber: 3,
    title: "Налаштування сервісу frontend та кореневих томів (volumes)",
    description:
      "Додаємо опис сервісу frontend у docker-compose.yaml: вказуємо build: ./frontend, порт '3000:3000', bind mount ./frontend/src:/app/src, залежність від backend та параметри stdin_open: true і tty: true (аналог прапорців -it для роботи React dev-server). Також реєструємо іменовані томи data та logs у кореневому блоці volumes.",
    image: img3,
    alt: "Конфігурація сервісу frontend та кореневого розділу volumes у docker-compose.yaml",
  },
  {
    stepNumber: 4,
    title: "Запуск усіх сервісів та успішна компіляція фронтенду",
    description:
      "Запускаємо систему через docker compose up: Docker Compose автоматично збирає образи та піднімає контейнери. У логах frontend-1 бачимо повідомлення 'Compiled successfully!' — клієнтська частина успішно стартувала на порту 3000.",
    command: "sudo docker compose up",
    image: img4,
    alt: "Успішна компіляція та запуск сервісу frontend-1 у логах Docker Compose",
  },
  {
    stepNumber: 5,
    title: "Перевірка статусу всіх контейнерів через docker ps -a",
    description:
      "Перевіряємо стан створених контейнерів: lesson80-frontend-1 та lesson80-mongodb-1 стабільно працюють, тоді як lesson80-backend-1 має статус Exited (0) (через відсутність підтримки нових змінних середовища у коді бекенду або помилку монтування директорії), що потребує подальшого налагодження.",
    command: "sudo docker ps -a",
    image: img5,
    alt: "Перевірка стану контейнерів lesson80-frontend-1, lesson80-backend-1 та lesson80-mongodb-1",
  },
];

const Lesson97: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 97. Повна оркестрація багатоконтейнерного додатку в Docker Compose
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми завершуємо перенесення всього трирівневого додатку{" "}
        <strong>Course Goals</strong> (MongoDB + Node.js/Express + React) у
        єдиний конфігураційний файл <code>docker-compose.yaml</code>. Ми
        налаштовуємо автоматичну збірку образів (<code>build</code>), порядок
        запуску сервісів (<code>depends_on</code>), інтерактивний режим для
        React (<code>stdin_open</code> та <code>tty</code>), а також усі томи та
        змінні середовища в одному декларативному описі.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> за допомогою <code>docker-compose.yaml</code>{" "}
        весь стек проєкту описується централізовано: директива{" "}
        <code>build</code> автоматично створює образи для <code>backend</code>{" "}
        та <code>frontend</code>, <code>depends_on</code> контролює черговість
        запуску контейнерів, а параметри <code>stdin_open: true</code> і{" "}
        <code>tty: true</code> забезпечують коректну роботу інтерактивного
        сервера розробки React без ручного введення громіздких CLI-команд.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson97;
