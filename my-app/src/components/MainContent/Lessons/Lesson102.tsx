import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson102/1.png";
import img2 from "./images/lesson102/2.png";
import img3 from "./images/lesson102/3.png";
import img4 from "./images/lesson102/4.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Запуск фонового контейнера Node.js в інтерактивному режимі",
    description:
      "Завантажуємо офіційний образ node та запускаємо його у фоновому режимі (-d) із прапорцями -it, щоб інтерактивна оболонка Node.js не завершувалася одразу після старту. Перевіряємо через docker ps, що контейнер отримав автоматичне ім'я funny_kepler.",
    command: "sudo docker run -it -d node",
    image: img1,
    alt: "Запуск контейнера node з прапорцями -it -d та перевірка через docker ps",
  },
  {
    stepNumber: 2,
    title:
      "Виконання команди всередині запущеного контейнера через docker exec",
    description:
      "За допомогою команди docker exec -it підключаємося до вже працюючого контейнера funny_kepler і запускаємо всередині нього утиліту npm init для інтерактивного створення файлу package.json.",
    command: "sudo docker exec -it funny_kepler npm init",
    image: img2,
    alt: "Виконання інтерактивної команди npm init всередині контейнера funny_kepler через docker exec",
  },
  {
    stepNumber: 3,
    title: "Зупинка фонового контейнера",
    description:
      "Після завершення роботи зупиняємо контейнер funny_kepler за допомогою команди docker stop.",
    command: "sudo docker stop funny_kepler",
    image: img3,
    alt: "Зупинка контейнера funny_kepler у терміналі",
  },
  {
    stepNumber: 4,
    title:
      "Використання утилітарного контейнера (Utility Container) напряму через docker run",
    description:
      "Замість попереднього запуску фонового контейнера передаємо команду npm init безпосередньо в docker run -it node npm init. Це перевизначає стандартну команду образу: контейнер запускається лише для виконання конкретної утиліти без необхідності встановлювати Node.js на хост-машину.",
    command: "sudo docker run -it node npm init",
    image: img4,
    alt: "Запуск утилітарного контейнера node з прямою командою npm init",
  },
];

const Lesson102: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 102. Утилітарні контейнери (Utility Containers) та виконання команд
        через docker exec і docker run
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми знайомимося з концепцією{" "}
        <strong>утилітарних контейнерів (Utility Containers)</strong> —
        підходом, який дозволяє запускати інструменти розробки (наприклад,{" "}
        <code>npm</code> або <code>node</code>) без їх локального встановлення
        на хост-машину. Ми розглядаємо два способи виконання допоміжних команд:
        через <code>docker exec</code> у вже запущеному контейнері та шляхом
        перевизначення команди за замовчуванням у <code>docker run</code>.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> команда <code>docker exec -it</code> дає
        змогу виконати додатковий процес усередині вже активного контейнера,
        тоді як передача команди в кінець{" "}
        <code>docker run -it &lt;image&gt; &lt;command&gt;</code> перетворює
        контейнер на одноразову утиліту, що виконує потрібну дію (як-от{" "}
        <code>npm init</code>) і коректно завершує роботу.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson102;
