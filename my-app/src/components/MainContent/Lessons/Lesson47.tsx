import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson47/1.png";
import img2 from "./images/lesson47/2.png";
import img3 from "./images/lesson47/3.png";
import img4 from "./images/lesson47/4.png";
import img5 from "./images/lesson47/5.png";
import img6 from "./images/lesson47/6.png";
import img7 from "./images/lesson47/7.png";
import img8 from "./images/lesson47/8.png";
import img9 from "./images/lesson47/9.png";
import img10 from "./images/lesson47/10.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Додавання анонімного (unnamed) volume у Dockerfile",
    description:
      'Відкриваємо Dockerfile та додаємо інструкцію VOLUME ["/app/feedback"], щоб директорія збереження відгуків усередині контейнера була прив\'язана до зовнішнього тому Docker.',
    image: img1,
    alt: "Додавання директиви VOLUME у Dockerfile",
  },
  {
    stepNumber: 2,
    title: "Видалення попереднього образу",
    description:
      "Перевіряємо список локальних образів та видаляємо старий образ feedback-node:latest, щоб зібрати оновлену версію з підтримкою volume.",
    command: "sudo docker images && sudo docker rmi feedback-node:latest",
    image: img2,
    alt: "Видалення старого Docker-образу feedback-node:latest",
  },
  {
    stepNumber: 3,
    title: "Збірка образу з тегом volumes",
    description:
      "Збираємо новий образ на основі оновленого Dockerfile та надаємо йому тег feedback-node:volumes.",
    command: "sudo docker build -t feedback-node:volumes .",
    image: img3,
    alt: "Збірка Docker-образу feedback-node:volumes",
  },
  {
    stepNumber: 4,
    title: "Запуск контейнера з анонімним volume",
    description:
      "Запускаємо контейнер у фоновому режимі з прапорцем --rm на порту 3000. Оскільки том задано лише через Dockerfile, Docker автоматично створює анонімний volume.",
    command:
      "sudo docker run -d -p 3000:80 --rm --name feedback-app feedback-node:volumes",
    image: img4,
    alt: "Запуск контейнера feedback-app з образу feedback-node:volumes",
  },
  {
    stepNumber: 5,
    title: "Перевірка роботи додатку в браузері",
    description:
      "Відкриваємо веб-додаток за зовнішньою IP-адресою віртуальної машини на порту 3000, заповнюємо форму (title1 / document1) та зберігаємо відгук у створений volume.",
    image: img5,
    alt: "Веб-форма Your Feedback у браузері на порту 3000",
  },
  {
    stepNumber: 6,
    title: "Перевірка створеного анонімного volume",
    description:
      "Переглядаємо список томів Docker. У виводі бачимо том із довгим згенерованим хеш-іменем — це анонімний volume, який прив'язаний лише до конкретного запущеного контейнера і видалиться разом із ним при використанні --rm.",
    command: "sudo docker volume ls",
    image: img6,
    alt: "Вивід команди sudo docker volume ls з анонімним томом",
  },
  {
    stepNumber: 7,
    title: "Видалення інструкції VOLUME з Dockerfile",
    description:
      'Щоб перейти на іменований volume, видаляємо рядок VOLUME ["/app/feedback"] із Dockerfile, оскільки іменовані томи створюються та підключаються під час запуску контейнера через CLI.',
    image: img7,
    alt: "Видалення директиви VOLUME з Dockerfile",
  },
  {
    stepNumber: 8,
    title: "Зупинка контейнера та перезбірка образу",
    description:
      "Зупиняємо запущений контейнер (через --rm він і його анонімний volume автоматично видаляються), видаляємо старий образ feedback-node:volumes і збираємо чистий образ без вбудованого анонімного тому.",
    command:
      "sudo docker stop 52549d79adfd && sudo docker rmi feedback-node:volumes && sudo docker build -t feedback-node:volumes .",
    image: img8,
    alt: "Зупинка контейнера, видалення та повторна збірка образу feedback-node:volumes",
  },
  {
    stepNumber: 9,
    title: "Запуск контейнера з іменованим (named) volume",
    description:
      "Запускаємо новий контейнер із прапорцем -v feedback:/app/feedback, де feedback — це фіксоване ім'я тому на хості, а /app/feedback — шлях усередині контейнера.",
    command:
      "sudo docker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback feedback-node:volumes",
    image: img9,
    alt: "Запуск контейнера з підключенням іменованого volume feedback",
  },
  {
    stepNumber: 10,
    title: "Перевірка збереження іменованого volume після зупинки контейнера",
    description:
      "Зупиняємо контейнер feedback-app (контейнер видаляється через --rm) та перевіряємо список томів командою docker volume ls. Іменований том feedback залишається в системі, а отже всі збережені відгуки будуть доступні під час наступних запусків нових контейнерів.",
    command: "sudo docker stop f7d9a175b15a && sudo docker volume ls",
    image: img10,
    alt: "Іменований volume feedback залишається у списку після зупинки контейнера",
  },
];

const Lesson47: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 47. Робота з Docker Volumes: перехід від анонімних до іменованих
        томів
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми вирішуємо проблему втрати даних після зупинки
        контейнера за допомогою <strong>Docker Volumes</strong>. Спочатку ми
        додали інструкцію <code>VOLUME</code> безпосередньо в{" "}
        <code>Dockerfile</code>, що створило{" "}
        <strong>анонімний (unnamed) volume</strong>. Однак такий підхід має
        суттєвий недолік: анонімний том прив’язаний до життєвого циклу
        конкретного контейнера — щойно контейнер зупиняється (особливо з
        прапорцем <code>--rm</code>), Docker видаляє цей том разом із усіма
        збереженими файлами, і його неможливо перепідключити до нового
        контейнера.
      </LessonIntro>
      <LessonIntro>
        Саме тому ми замінили анонімний том на{" "}
        <strong>іменований (named) volume</strong> (
        <code>-v feedback:/app/feedback</code>). Іменований том існує незалежно
        від контейнерів: навіть коли контейнер зупиняється і видаляється, дані
        залишаються на хост-машині під зрозумілим іменем <code>feedback</code> і
        автоматично підтягуються при запуску наступних екземплярів додатку.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson47;
