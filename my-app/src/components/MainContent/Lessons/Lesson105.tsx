import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson105/1.png";
import img2 from "./images/lesson105/2.png";
import img3 from "./images/lesson105/3.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Створення мінімалістичного Dockerfile для утилітарного образу",
    description:
      "Відкриваємо Dockerfile у редакторі nano та описуємо легковаговий образ на базі node:14-alpine, встановлюючи робочу директорію WORKDIR /app без інструкції CMD (оскільки команду ми передаватимемо під час запуску контейнера).",
    image: img1,
    alt: "Редагування Dockerfile на базі node:14-alpine із заданням WORKDIR /app",
  },
  {
    stepNumber: 2,
    title: "Збірка власного утилітарного образу node-util",
    description:
      "Збираємо власний Docker-образ із тегом node-util на основі створеного Dockerfile.",
    command: "sudo docker build -t node-util .",
    image: img2,
    alt: "Збірка образу node-util у терміналі",
  },
  {
    stepNumber: 3,
    title: "Генерація файлу package.json на хост-машині через Bind Mount",
    description:
      "Запускаємо утилітарний контейнер node-util з інтерактивним режимом (-it), прив’язкою поточної директорії проєкту до /app (-v) та командою npm init. Завдяки bind mount створений всередині контейнера файл package.json одразу зберігається у локальній папці на хості.",
    command:
      "sudo docker run -it -v /home/pavliuk_ruslana_zpizp41/university-studies-web-infrastructure-course-materials/lesson102:/app node-util npm init",
    image: img3,
    alt: "Запуск утилітарного контейнера node-util із bind mount та інтерактивною ініціалізацією npm init",
  },
];

const Lesson105: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 105. Створення власного утилітарного образу (Utility Image) та
        робота з Bind Mounts
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми створюємо власний легковаговий утилітарний Docker-образ
        на базі <code>node:14-alpine</code> із заданою робочою директорією{" "}
        <code>/app</code>. Поєднуючи такий образ із механізмом{" "}
        <strong>Bind Mounts</strong> (<code>-v</code>), ми отримуємо змогу
        виконувати команди ініціалізації та керування залежностями (
        <code>npm init</code>) у контейнері так, щоб згенеровані файли (як-от{" "}
        <code>package.json</code>) одразу з’являлися на хост-машині.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> власний утилітарний образ (
        <code>node-util</code>) у зв’язці з <code>Bind Mount</code> дозволяє
        повністю ізолювати інструменти розробки в контейнері, зберігаючи
        результати їх роботи безпосередньо у файловій системі хоста без
        необхідності встановлювати Node.js локально.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson105;
