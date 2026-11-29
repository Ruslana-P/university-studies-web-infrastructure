import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

// Переконайтеся, що назви та шлях до файлів відповідають вашій папці images
import img1 from "./images/lesson36-assignment/1.png";
import img2 from "./images/lesson36-assignment/2.png";
import img3 from "./images/lesson36-assignment/3.png";
import img4 from "./images/lesson36-assignment/4.png";
import img5 from "./images/lesson36-assignment/5.png";
import img6 from "./images/lesson36-assignment/6.png";
import img7 from "./images/lesson36-assignment/7.png";
import img8 from "./images/lesson36-assignment/8.png";
import img9 from "./images/lesson36-assignment/9.png";
import img10 from "./images/lesson36-assignment/10.png";
import img11 from "./images/lesson36-assignment/11.png";
import img12 from "./images/lesson36-assignment/12.png";
import img13 from "./images/lesson36-assignment/13.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Dockerfile для Node.js-додатку",
    description:
      "Створюємо Dockerfile на базі образу node із копіюванням файлів, встановленням залежностей та запуском server.js.",
    command: `cat <<EOF > Dockerfile
FROM node
WORKDIR /app
COPY . .
RUN npm install
CMD ["node", "server.js"]
EOF`,
    image: img1,
    alt: "Створення Dockerfile для Node.js-додатку",
  },
  {
    stepNumber: 2,
    title: "Збірка Node.js-образу",
    description:
      "Збираємо образ під назвою lesson-36-node-image із поточної директорії.",
    command: "sudo docker build -t lesson-36-node-image .",
    image: img2,
    alt: "Збірка Docker-образу lesson-36-node-image",
  },
  {
    stepNumber: 3,
    title: "Перевірка створеного образу",
    description:
      "Перевіряємо наявність образу lesson-36-node-image:latest у списку локальних образів.",
    command: "sudo docker images",
    image: img3,
    alt: "Список локальних образів із lesson-36-node-image",
  },
  {
    stepNumber: 4,
    title: "Перевірка Node.js-додатку в браузері",
    description:
      "Відкриваємо запущений контейнер за зовнішньою IP-адресою на порту 3000 та бачимо вітальне повідомлення.",
    image: img4,
    alt: "Сторінка базового Node.js-додатку в браузері",
  },
  {
    stepNumber: 5,
    title: "Зупинка тестового контейнера",
    description:
      "Знаходимо активний контейнер через docker ps та зупиняємо його за ID.",
    command: "sudo docker ps && sudo docker stop 272a64c17d6c",
    image: img5,
    alt: "Зупинка контейнера 272a64c17d6c",
  },
  {
    stepNumber: 6,
    title: "Очищення зупинених контейнерів",
    description:
      "Видаляємо всі зупинені контейнери командою docker container prune.",
    command: "sudo docker container prune",
    image: img6,
    alt: "Очищення зупинених контейнерів через prune",
  },
  {
    stepNumber: 7,
    title: "Іменований контейнер із перезапуском",
    description:
      "Запускаємо контейнер із власним іменем node-cnt-try2, зупиняємо та повторно запускаємо його за цим іменем.",
    command:
      "sudo docker run -p 3000:3000 -d --name node-cnt-try2 lesson-36-node-image && sudo docker stop node-cnt-try2 && sudo docker start node-cnt-try2",
    image: img7,
    alt: "Запуск, зупинка та перезапуск іменованого контейнера node-cnt-try2",
  },
  {
    stepNumber: 8,
    title: "Dockerfile для Python-додатку",
    description:
      "Створюємо Dockerfile на базі python для запуску інтерактивного скрипта розрахунку ІМТ (bni.py).",
    command: `cat <<EOF > Dockerfile
FROM python
WORKDIR /app
COPY . .
CMD ["python", "bni.py"]
EOF`,
    image: img8,
    alt: "Створення Dockerfile для Python-додатку",
  },
  {
    stepNumber: 9,
    title: "Збірка Python-образу",
    description:
      "Збираємо образ під назвою lesson-36-python-app із поточної директорії.",
    command: "sudo docker build -t lesson-36-python-app .",
    image: img9,
    alt: "Збірка Docker-образу lesson-36-python-app",
  },
  {
    stepNumber: 10,
    title: "Перевірка обох зібраних образів",
    description:
      "Перевіряємо через docker images, що обидва образи (Node.js та Python) готові до роботи.",
    command: "sudo docker images",
    image: img10,
    alt: "Список образів із lesson-36-node-image та lesson-36-python-app",
  },
  {
    stepNumber: 11,
    title: "Інтерактивний запуск із автовидаленням (-it --rm)",
    description:
      "Запускаємо контейнер в інтерактивному режимі з автовидаленням після завершення та вводимо вхідні параметри.",
    command: "sudo docker run -it --rm lesson-36-python-app:latest",
    image: img11,
    alt: "Інтерактивне виконання контейнера з прапорцями -it --rm",
  },
  {
    stepNumber: 12,
    title: "Зупинка кількох контейнерів одночасно",
    description:
      "Передаємо кілька ID контейнерів в одну команду docker stop для їхньої одночасної зупинки.",
    command: "sudo docker stop a7010180b064 c6da3b5dceae 39b64502cf9d",
    image: img12,
    alt: "Одночасна зупинка трьох контейнерів",
  },
  {
    stepNumber: 13,
    title: "Фінальне очищення контейнерів",
    description:
      "Видаляємо всі зупинені після виконання завдання контейнери через docker container prune.",
    command: "sudo docker container prune",
    image: img13,
    alt: "Фінальне очищення зупинених контейнерів",
  },
];

const Lesson36A: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 36. Практичне завдання (Assignment): контейнеризація Node.js та
        Python додатків
      </LessonTitle>
      <LessonIntro>
        Це практичне завдання до Уроку 36 закріплює повний цикл роботи з
        образами та контейнерами Docker на прикладі двох проєктів — веб-сервера
        на Node.js та консольного Python-скрипта.
      </LessonIntro>
      <LessonIntro>
        У межах завдання виконано створення <code>Dockerfile</code>, збірку
        образів, запуск із мапінгом портів та власними іменами, інтерактивний
        режим з автовидаленням (<code>-it --rm</code>), а також групову зупинку
        й очищення контейнерів.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson36A;
