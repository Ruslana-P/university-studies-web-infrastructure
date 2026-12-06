import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson58/1.png";
import img2 from "./images/lesson58/2.png";
import img3 from "./images/lesson58/3.png";
import img4 from "./images/lesson58/4.png";
import img5 from "./images/lesson58/5.png";
import img6 from "./images/lesson58/6.png";
import img7 from "./images/lesson58/7.png";
import img8 from "./images/lesson58/8.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Використання змінної середовища у коді додатку (server.js)",
    description:
      "Замість жорстко зашитого порту 80 у методі app.listen(...) підключаємо зчитування порту зі змінних середовища Node.js (process.env.PORT). Це дозволяє гнучко змінювати порт запуску сервера без редагування вихідного коду.",
    image: img1,
    alt: "Налаштування динамічного порту через process.env у файлі server.js",
  },
  {
    stepNumber: 2,
    title: "Оголошення змінної середовища ENV у Dockerfile",
    description:
      "Додаємо у Dockerfile інструкцію ENV PORT 80 (у синтаксисі Docker пишеться без двокрапки) та оновлюємо EXPOSE $PORT. Тепер змінна PORT доступна всередині контейнера під час його роботи.",
    image: img2,
    alt: "Додавання директиви ENV PORT та EXPOSE $PORT у Dockerfile",
  },
  {
    stepNumber: 3,
    title: "Збірка образу з підтримкою змінних середовища",
    description:
      "Збираємо оновлений образ із тегом feedback-note:env, у якому вже закладено базове значення змінної середовища PORT.",
    command: "sudo docker build -t feedback-note:env .",
    image: img3,
    alt: "Збірка Docker-образу feedback-note:env",
  },
  {
    stepNumber: 4,
    title: "Запуск контейнера із зібраного образу",
    description:
      "Запускаємо контейнер у фоновому режимі з підключенням іменованого тому feedback, read-only коду проєкту та анонімних томів для temp і node_modules.",
    command:
      "sudo docker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback -v /home/pavliuk_ruslana_zpizp41/university-studies-web-infrastructure-course-materials/lesson44:/app:ro -v /app/temp -v /app/node_modules feedback-note:env",
    image: img4,
    alt: "Запуск контейнера feedback-app з образу feedback-note:env",
  },
  {
    stepNumber: 5,
    title: "Додавання аргументу збірки (ARG) у Dockerfile",
    description:
      "Оголошуємо аргумент збірки ARG DEFAULT_PORT=80 на початку Dockerfile та передаємо його значення у змінну середовища: ENV PORT $DEFAULT_PORT. Це дозволяє задавати порт за замовчуванням ще на етапі створення образу.",
    image: img5,
    alt: "Використання ARG DEFAULT_PORT=80 у Dockerfile",
  },
  {
    stepNumber: 6,
    title: "Перевірка фінальної конфігурації Dockerfile з ARG та ENV",
    description:
      "Перевіряємо повний вміст Dockerfile: ARG визначає значення, доступне лише під час виконання docker build, а ENV фіксує його для запущеного контейнера.",
    image: img6,
    alt: "Повний вміст Dockerfile з інструкціями ARG та ENV",
  },
  {
    stepNumber: 7,
    title: "Збірка стандартного образу (web-app) зі значенням за замовчуванням",
    description:
      "Збираємо образ feedback-node:web-app без передачі додаткових параметрів — Docker автоматично використовує значення DEFAULT_PORT=80, вказане в Dockerfile.",
    command: "sudo docker build -t feedback-node:web-app .",
    image: img7,
    alt: "Збірка образу feedback-node:web-app зі стандартним портом 80",
  },
  {
    stepNumber: 8,
    title: "Перевизначення ARG під час збірки через --build-arg",
    description:
      "Збираємо окремий образ для розробки (feedback-node:dev), передаючи прапорець --build-arg DEFAULT_PORT=8080. Таким чином ми змінюємо конфігурацію порту на етапі збірки без внесення правок у сам Dockerfile.",
    command:
      "sudo docker build -t feedback-node:dev --build-arg DEFAULT_PORT=8080 .",
    image: img8,
    alt: "Збірка образу feedback-node:dev з перевизначенням --build-arg DEFAULT_PORT=8080",
  },
];

const Lesson58: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 58. Аргументи збірки (ARG) та змінні середовища (ENV) у Docker
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми робимо конфігурацію Docker-образу гнучкою за допомогою{" "}
        <strong>ARG</strong> (Build Arguments) та <strong>ENV</strong>{" "}
        (Environment Variables). Головна різниця між ними полягає в області дії:{" "}
        <code>ARG</code> доступні виключно під час збірки образу (
        <code>docker build</code>), тоді як <code>ENV</code> зберігаються
        всередині образу та доступні безпосередньо коду додатку під час роботи
        контейнера (<code>docker run</code>).
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> поєднання інструкцій <code>ARG</code> та{" "}
        <code>ENV</code> дозволяє створювати універсальні образи для різних
        середовищ (наприклад, <code>web-app</code> для продакшену на порту 80 та{" "}
        <code>dev</code> для розробки на порту 8080) без дублювання коду чи
        ручного редагування <code>Dockerfile</code>. Крім того, будь-яку змінну{" "}
        <code>ENV</code> можна також перевизначити під час запуску контейнера
        через прапорець <code>-e</code> або файл <code>--env-file</code>.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson58;
