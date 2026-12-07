import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson66/1.png";
import img2 from "./images/lesson66/2.png";
import img3 from "./images/lesson66/3.png";
import img4 from "./images/lesson66/4.png";
import img5 from "./images/lesson66/5.png";
import img6 from "./images/lesson66/6.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Збірка Docker-образу для додатка",
    description:
      "Збираємо образ із тегом favorite-node на основі нашого Dockerfile.",
    command: "sudo docker build -t favorite-node .",
    image: img1,
    alt: "Збірка Docker-образу favorite-node у терміналі",
  },
  {
    stepNumber: 2,
    title: "Невдалий запуск контейнера через недоступність localhost",
    description:
      "Запускаємо контейнер у фоновому режимі з прапорцем --rm, але перевірка через docker ps показує, що він одразу впав. Оскільки сервер запускається лише в колбеку успішного підключення до MongoDB, а localhost усередині контейнера вказує на сам контейнер, а не на хост-машину, підключення завершується помилкою.",
    command:
      "sudo docker run --name favorite -d --rm -p 3000:3000 favorite-node",
    image: img2,
    alt: "Спроба запуску контейнера favorite, який одразу зупинився",
  },
  {
    stepNumber: 3,
    title: "Тимчасове відключення MongoDB та перевірка ендпоінту /movies",
    description:
      "Щоб переконатися, що проблема саме в підключенні до бази даних, ми закоментували mongoose.connect(...), запустили app.listen(3000) напряму та перезібрали контейнер. Запит GET до localhost:3000/movies у Postman успішно повертає дані із зовнішнього API SWAPI (200 OK).",
    image: img3,
    alt: "Успішний GET-запит до localhost:3000/movies у Postman зі статусом 200 OK",
  },
  {
    stepNumber: 4,
    title: "Перевірка ендпоінту /people без підключення до БД",
    description:
      "Аналогічно перевіряємо маршрут GET localhost:3000/people у Postman — контейнер стабільно працює та отримує список персонажів із зовнішнього API.",
    image: img4,
    alt: "Успішний GET-запит до localhost:3000/people у Postman зі статусом 200 OK",
  },
  {
    stepNumber: 5,
    title: "Проблемний рядок підключення у коді (localhost)",
    description:
      "Повертаємо блок підключення до бази даних у коді. Бачимо першопричину збою: адреса 'mongodb://localhost:27017/swfavorites' змушує Docker шукати базу MongoDB усередині ізольованого контейнера, хоча вона запущена локально на хост-машині.",
    image: img5,
    alt: "Код підключення mongoose.connect із використанням localhost",
  },
  {
    stepNumber: 6,
    title: "Виправлення адреси БД через host.docker.internal",
    description:
      "Замінюємо localhost на спеціальний домен Docker — host.docker.internal ('mongodb://host.docker.internal:27017/swfavorites'). Це дозволяє контейнеру звертатися безпосередньо до сервісів, запущених на хост-машині.",
    image: img6,
    alt: "Оновлений код mongoose.connect із використанням host.docker.internal",
  },
];

const Lesson66: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 66. Взаємодія контейнера з локальною базою даних на хост-машині
        (host.docker.internal)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розгортаємо REST API на базі Node.js та Express, який
        отримує дані про фільми та персонажів «Зоряних війн» із зовнішнього
        сервісу <strong>SWAPI</strong> (<code>/movies</code>,{" "}
        <code>/people</code>) та зберігає обрані елементи у локальну базу{" "}
        <strong>MongoDB</strong> (<code>/favorites</code>). Головне завдання
        уроку — вирішити проблему підключення контейнера до бази даних, що
        працює безпосередньо на хост-машині.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> усередині Docker-контейнера{" "}
        <code>localhost</code> завжди посилається на мережевий інтерфейс самого
        контейнера. Для доступу до локальних сервісів, запущених на комп’ютері
        розробника (наприклад, локальної MongoDB), слід використовувати
        спеціальне ім’я <code>host.docker.internal</code>, яке Docker
        автоматично резолвить у IP-адресу хост-машини.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson66;
