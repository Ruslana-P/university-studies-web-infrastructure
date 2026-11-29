import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson13/1.png";
import img2 from "./images/lesson13/2.png";
import img3 from "./images/lesson13/3.png";
import img4 from "./images/lesson13/4.png";
import img5 from "./images/lesson13/5.png";
import img6 from "./images/lesson13/6.png";
import img7 from "./images/lesson13/7.png";
import img8 from "./images/lesson13/8.png";
import img9 from "./images/lesson13/9.png";
import img10 from "./images/lesson13/10.png";
import img11 from "./images/lesson13/11.png";
import img12 from "./images/lesson13/12.png";
import img13 from "./images/lesson13/13.png";
import img14 from "./images/lesson13/14.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Створення директорії проєкту",
    description:
      "Створюємо окрему робочу папку docker-app для файлів майбутнього Node.js-додатку та відразу переходимо в неї.",
    command: "mkdir -p docker-app && cd docker-app",
    image: img1,
    alt: "Створення директорії docker-app та перехід до неї в терміналі",
  },
  {
    stepNumber: 2,
    title: "Створення файлу конфігурації package.json",
    description:
      'Ініціалізуємо файл package.json, вказуємо підтримку ES-модулів ("type": "module") та додаємо залежність express версії ^4.17.1.',
    command: `cat << 'EOF' > package.json
{
  "name": "docker-complete",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "test": "echo \\"Error: no test specified\\" && exit 1"
  },
  "dependencies": {
    "express": "^4.17.1"
  }
}
EOF`,
    image: img2,
    alt: "Створення файлу package.json із залежністю Express",
  },
  {
    stepNumber: 3,
    title: "Створення допоміжного модуля helpers.mjs",
    description:
      "Створюємо файл helpers.mjs із функцією connectToDatabase, яка імітує асинхронне підключення до бази даних із затримкою в 1 секунду.",
    command: `cat << 'EOF' > helpers.mjs
const connectToDatabase = () => {
  const dummyPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve();
    }, 1000);
  });

  return dummyPromise;
};

export default connectToDatabase;
EOF`,
    image: img3,
    alt: "Створення файлу helpers.mjs із функцією connectToDatabase",
  },
  {
    stepNumber: 4,
    title: "Створення основного файлу додатку app.mjs",
    description:
      "Створюємо файл app.mjs, який запускає Express-сервер на порту 3000, викликає асинхронне підключення до бази даних із helpers.mjs та повертає HTML-відповідь на головній сторінці.",
    command: `cat << 'EOF' > app.mjs
import express from 'express';

import connectToDatabase from './helpers.mjs'

const app = express();

app.get('/', (req, res) => {
  res.send('<h2>Hi there!</h2>');
});

await connectToDatabase();

app.listen(3000);
EOF`,
    image: img4,
    alt: "Створення файлу app.mjs із кодом Express-сервера через термінал",
  },
  {
    stepNumber: 5,
    title: "Створення Dockerfile з інструкціями для збірки образу",
    description:
      "Описуємо конфігурацію контейнера у файлі Dockerfile: беремо базовий образ node:14, задаємо робочу директорію /app, встановлюємо залежності з package.json, копіюємо код, відкриваємо порт 3000 та вказуємо команду запуску node app.mjs.",
    command: `cat << 'EOF' > Dockerfile
FROM node:14

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

EXPOSE 3000

CMD ["node", "app.mjs"]
EOF`,
    image: img5,
    alt: "Створення файлу Dockerfile з інструкціями для Node.js-контейнера",
  },
  {
    stepNumber: 6,
    title: "Перевірка структури файлів проєкту",
    description:
      "Перевіряємо наявні файли у робочій директорії ~/docker-app перед складанням Docker-образу.",
    command: "ls -la",
    image: img6,
    alt: "Вміст директорії docker-app із файлами проєкту",
  },
  {
    stepNumber: 7,
    title: "Перша збірка Docker-образу без тегу",
    description:
      "Виконуємо збірку образу на основі Dockerfile. Docker завантажує базовий образ node:14, копіює package.json, встановлює залежності через npm install та пакує файли додатку.",
    command: "sudo docker build .",
    image: img7,
    alt: "Процес збірки Docker-образу з базовим шаром node:14",
  },
  {
    stepNumber: 8,
    title: "Перевірка списку образів (прихований dangling-образ)",
    description:
      "Після збірки без прапорця -t команда docker images не відображає новий образ у стандартному списку, оскільки він створився без імені та тегу (як dangling-образ).",
    command: "sudo docker images",
    image: img8,
    alt: "Порожній вивід команди sudo docker images після збірки без тегу",
  },
  {
    stepNumber: 9,
    title: "Перезбірка образу з іменем та тегом",
    description:
      "Повторно збираємо образ, додавши прапорець -t my-node-app. Завдяки кешуванню попередніх шарів збірка проходить менш ніж за секунду.",
    command: "sudo docker build -t my-node-app .",
    image: img9,
    alt: "Швидка перезбірка Docker-образу з тегом my-node-app",
  },
  {
    stepNumber: 10,
    title: "Перевірка створеного образу my-node-app",
    description:
      "Повторно перевіряємо список локальних образів — тепер образ my-node-app:latest коректно відображається в таблиці із зазначенням його ID та розміру.",
    command: "sudo docker images",
    image: img10,
    alt: "Образ my-node-app:latest у списку локальних Docker-образів",
  },
  {
    stepNumber: 11,
    title: "Запуск контейнера у фоновому режимі з прокиданням порту",
    description:
      "Запускаємо контейнер my-app-container у фоновому режимі (-d) та прокидаємо порт 3000 віртуальної машини на порт 3000 всередині контейнера (-p 3000:3000).",
    command:
      "sudo docker run -d -p 3000:3000 --name my-app-container my-node-app",
    image: img11,
    alt: "Запуск контейнера my-app-container з мапінгом портів 3000:3000",
  },
  {
    stepNumber: 12,
    title: "Отримання зовнішньої IP-адреси віртуальної машини",
    description:
      "Щоб відкрити запущений веб-додаток у браузері з локального комп'ютера, дізнаємося зовнішню публічну IP-адресу нашої віртуальної машини Google Cloud (34.158.230.246).",
    command: "curl -s ifconfig.me; echo",
    image: img12,
    alt: "Визначення зовнішньої IP-адреси віртуальної машини в терміналі",
  },
  {
    stepNumber: 13,
    title: "Перевірка доступності сервера та фінальне підключення",
    description:
      "Після усунення помилок запуску та налаштування мережевого доступу повторно звіряємо зовнішню IP-адресу для переходу за адресою http://34.158.230.246:3000.",
    command: "curl -s ifconfig.me; echo",
    image: img13,
    alt: "Підтвердження зовнішньої IP-адреси перед відкриттям у браузері",
  },
  {
    stepNumber: 14,
    title: "Перевірка роботи контейнеризованого додатку в браузері",
    description:
      "Відкриваємо http://34.158.230.246:3000 у браузері та отримуємо відповідь «Hi there!» від нашого Node.js-додатку, що працює всередині Docker-контейнера.",
    image: img14,
    alt: "Успішне відображення сторінки Hi there! у браузері за зовнішньою IP-адресою",
  },
];

const Lesson13: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 13. Створення Docker-образу та запуск Node.js-додатку в контейнері
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми з нуля створюємо файли веб-додатку на Node.js
        (Express), описуємо інструкції для збірки в Dockerfile, пакуємо проєкт у
        Docker-образ та запускаємо контейнер із прокиданням портів для перевірки
        у браузері.
      </LessonIntro>
      <LessonIntro>
        Під час роботи ми також розбираємо типові практичні ситуації: чому образ
        без тегу не відображається у стандартному списку, як виправляти помилки
        при відсутності вхідного файлу в контейнері та як перезапускати
        контейнер після оновлення образу.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson13;
