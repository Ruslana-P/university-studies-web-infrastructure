import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson91/1.png";
import img2 from "./images/lesson91/2.png";
import img3 from "./images/lesson91/3.png";
import img4 from "./images/lesson91/4.png";
import img5 from "./images/lesson91/5.png";
import img6 from "./images/lesson91/6.png";
import img7 from "./images/lesson91/7.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Перевірка встановленої версії Docker Compose",
    description:
      "Переконуємося, що у системі доступний плагін Docker Compose, виконавши команду перевірки версії у терміналі.",
    command: "docker compose version",
    image: img1,
    alt: "Перевірка версії Docker Compose у терміналі",
  },
  {
    stepNumber: 2,
    title: "Створення директорії та файлу змінних середовища (mongo.env)",
    description:
      "У корені проєкту створюємо окрему папку env та файл mongo.env, куди винесемо облікові дані для ініціалізації бази даних MongoDB.",
    command: "mkdir env && cd ./env && touch mongo.env",
    image: img2,
    alt: "Створення директорії env та файлу mongo.env",
  },
  {
    stepNumber: 3,
    title: "Заповнення змінних середовища у файлі mongo.env",
    description:
      "Відкриваємо mongo.env у редакторі nano та прописуємо змінні MONGO_INITDB_ROOT_USERNAME=max і MONGO_INITDB_ROOT_PASSWORD=secret у форматі ключ=значення.",
    image: img3,
    alt: "Редагування файлу mongo.env із обліковими даними MongoDB",
  },
  {
    stepNumber: 4,
    title: "Створення конфігураційного файлу docker-compose.yaml",
    description:
      "Описуємо перший сервіс — mongodb — у файлі docker-compose.yaml: вказуємо образ mongo, підключаємо іменований том data:/data/db (та оголошуємо його у кореневому розділі volumes) і передаємо змінні середовища через директиву env_file: ./env/mongo.env.",
    image: img4,
    alt: "Створення файлу docker-compose.yaml із конфігурацією сервісу mongodb",
  },
  {
    stepNumber: 5,
    title: "Очищення невикористовуваних образів і зупинених контейнерів",
    description:
      "Перед запуском інфраструктури через Docker Compose очищаємо систему від старих зупинених контейнерів та висячих (dangling) образів.",
    command: "sudo docker image prune && sudo docker container prune",
    image: img5,
    alt: "Очищення невикористовуваних образів і контейнерів через docker prune",
  },
  {
    stepNumber: 6,
    title: "Запуск сервісу за допомогою docker compose up",
    description:
      "Виконуємо команду docker compose up: Docker Compose автоматично створює іменований том (lesson80_data), ізольовану мережу за замовчуванням (lesson80_default) та запускає контейнер бази даних lesson80-mongodb-1.",
    command: "sudo docker compose up",
    image: img6,
    alt: "Запуск сервісу MongoDB через docker compose up та автоматичне створення мережі й тому",
  },
  {
    stepNumber: 7,
    title: "Перевірка запущеного контейнера через docker ps -a",
    description:
      "У сусідній вкладці терміналу перевіряємо список контейнерів і бачимо активний контейнер lesson80-mongodb-1, створений та налаштований автоматично відповідно до docker-compose.yaml.",
    command: "sudo docker ps -a",
    image: img7,
    alt: "Перевірка статусу контейнера lesson80-mongodb-1 у виводі docker ps -a",
  },
];

const Lesson91: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 91. Вступ до Docker Compose: декларативний опис сервісів та змінних
        середовища
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми переходимо від довгих ручних команд{" "}
        <code>docker run</code> до декларативного управління інфраструктурою за
        допомогою <strong>Docker Compose</strong>. Ми створюємо конфігураційний
        файл <code>docker-compose.yaml</code>, налаштовуємо у ньому перший
        сервіс <strong>MongoDB</strong> з іменованим томом (<code>volumes</code>
        ) та підключаємо зовнішній файл змінних середовища (
        <code>env_file</code>).
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> файл <code>docker-compose.yaml</code>{" "}
        дозволяє описати всі параметри контейнера (образ, томи, змінні
        середовища через <code>env_file</code>) в одному місці. Під час
        виконання <code>docker compose up</code> утиліта самостійно створює
        спільну мережу проєкту, ініціалізує іменовані томи та піднімає описані
        сервіси однією командою.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson91;
