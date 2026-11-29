import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

// Переконайтеся, що назви та шлях до файлів відповідають вашій папці images
import img1 from "./images/lesson36/1.png";
import img2 from "./images/lesson36/2.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Перегляд детальних метаданих образу (docker inspect)",
    description:
      "Виконуємо команду sudo docker inspect cc010142cd2e для образу my-node-app:latest. Docker повертає структурований JSON-масив із повною технічною інформацією: повний SHA-256 ідентифікатор, теги, дату створення, відкриті порти (3000/tcp) та змінні середовища (PATH, NODE_VERSION, YARN_VERSION)[cite: 19].",
    command: "sudo docker inspect cc010142cd2e",
    image: img1,
    alt: "Вивід JSON-метаданих образу cc010142cd2e командою sudo docker inspect",
  },
  {
    stepNumber: 2,
    title: "Іменування контейнерів за допомогою прапорця --name",
    description:
      "Спочатку запускаємо контейнер без вказання імені — Docker автоматично генерує випадкове ім’я (awesome_stonebraker), за яким його можна зупинити (sudo docker stop awesome_stonebraker). Далі запускаємо контейнер із власним зрозумілим іменем за допомогою прапорця --name nameSelectedbyMe (sudo docker run -p 3000:80 -d --rm --name nameSelectedbyMe 125a54cf287e) та зупиняємо його вже за цим іменем[cite: 18].",
    command:
      "sudo docker run -p 3000:80 -d --rm --name nameSelectedbyMe 125a54cf287e && sudo docker ps && sudo docker stop nameSelectedbyMe",
    image: img2,
    alt: "Запуск контейнера з власним іменем через --name nameSelectedbyMe та керування ним за іменем",
  },
];

const Lesson36: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 33-36. Інспектування образів (docker inspect) та іменування
        контейнерів (--name)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розбираємо два корисні інструменти для адміністрування
        Docker: детальний аналіз конфігурації образів та контейнерів через{" "}
        <code>docker inspect</code> і призначення власних імен контейнерам під
        час запуску.
      </LessonIntro>
      <LessonIntro>
        Замість того щоб постійно копіювати хеші ідентифікаторів або покладатися
        на випадкові імена, які генерує Docker, прапорець <code>--name</code>{" "}
        дозволяє задавати контейнерам зрозумілі назви для зручного запуску,
        зупинки та моніторингу.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson36;
