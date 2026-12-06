import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson42/1.png";
import img2 from "./images/lesson42/2.png";
import img3 from "./images/lesson42/3.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Створення Dockerfile для Node.js-додатку",
    description:
      "У директорії проєкту створюємо файл Dockerfile у редакторі nano. Вказуємо базовий образ node:14, робочу директорію /app, копіюємо package.json для встановлення залежностей (npm install), після чого копіюємо решту коду, відкриваємо порт 80 (EXPOSE 80) та задаємо команду запуску сервера node server.js.",
    command: "nano Dockerfile",
    image: img1,
    alt: "Редагування Dockerfile у текстовому редакторі GNU nano",
  },
  {
    stepNumber: 2,
    title: "Збірка Docker-образу (docker build)",
    description:
      "Виконуємо збірку образу на основі створеного Dockerfile та присвоюємо йому тег feedback-node. Docker поетапно завантажує базовий образ, встановлює npm-пакети та формує готовий образ додатку.",
    command: "sudo docker build -t feedback-node .",
    image: img2,
    alt: "Процес збірки образу feedback-node у терміналі",
  },
  {
    stepNumber: 3,
    title: "Запуск контейнера з зібраного образу",
    description:
      "Запускаємо контейнер у фоновому режимі (-d) під іменем feedback-app із прокиданням порту 3001 хоста на 80-й порт контейнера (-p 3001:80) та прапорцем --rm для автоматичного видалення контейнера після його зупинки.",
    command:
      "sudo docker run -p 3001:80 -d --name feedback-app --rm feedback-node:latest",
    image: img3,
    alt: "Запуск контейнера feedback-app на порту 3001",
  },
];

const Lesson42: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 42. Створення Docker-образу та проблема втрати даних у контейнерах
      </LessonTitle>
      <LessonIntro>
        У цьому розділі нам потрібно створити Docker-образ для веб-додатку на{" "}
        <strong>Node.js (Express)</strong>, який приймає відгуки користувачів
        через HTML-форму та зберігає їх у текстові файли. Під час надсилання
        форми сервер спочатку записує файл у тимчасову папку <code>temp</code>,
        перевіряє, чи не існує вже відгук із такою назвою у директорії{" "}
        <code>feedback</code> (якщо існує — перенаправляє на сторінку{" "}
        <code>/exists</code>), інакше переносить файл у <code>feedback</code>,
        звідки збережені файли роздаються як статичні.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> ми успішно створили образ{" "}
        <code>feedback-node</code> та запустили на його основі робочий
        контейнер, який коректно обробляє та зберігає відгуки. Проте є важлива
        проблема: щойно контейнер зупиняється, усі створені файли відгуків
        зникають, оскільки в нас наразі немає постійного сховища для збереження
        даних між перезапусками контейнерів. Саме це ми виправимо на наступному
        кроці за допомогою <strong>Docker Volumes</strong>.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson42;
