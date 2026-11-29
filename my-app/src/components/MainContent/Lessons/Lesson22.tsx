import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

// Переконайтеся, що назви та шлях до файлів відповідають вашій папці images
import img1 from "./images/lesson22/1.png";
import img2 from "./images/lesson22/2.png";
import img3 from "./images/lesson22/3.png";
import img4 from "./images/lesson22/4.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Збірка Docker-образу з тегом section-2-node-app",
    description:
      "Виконуємо збірку Docker-образу з поточної директорії, присвоюючи йому назву section-2-node-app за допомогою прапорця -t. Завдяки використанню кешованих шарів (CACHED) процес збірки завершується всього за 0.5 секунди.",
    command: "sudo docker build -t section-2-node-app .",
    image: img1,
    alt: "Швидка збірка Docker-образу section-2-node-app із використанням кешованих шарів",
  },
  {
    stepNumber: 2,
    title: "Перевірка створеного образу та його ідентифікатора",
    description:
      "Перевіряємо список локальних образів командою sudo docker images. У таблиці з'явився новий образ section-2-node-app:latest з унікальним ідентифікатором (IMAGE ID) 125a54cf287e.",
    command: "sudo docker images",
    image: img2,
    alt: "Список Docker-образів із новоствореним section-2-node-app:latest та ID 125a54cf287e",
  },
  {
    stepNumber: 3,
    title: "Запуск контейнера за ID образу з прокиданням портів 3000:80",
    description:
      "Запускаємо контейнер на основі його ідентифікатора 125a54cf287e та налаштовуємо мапінг портів -p 3000:80. Це перенаправляє запити із зовнішнього порту 3000 віртуальної машини на внутрішній порт 80, який слухає Node.js-сервер усередині контейнера.",
    command: "sudo docker run -p 3000:80 125a54cf287e",
    image: img3,
    alt: "Запуск контейнера за ID 125a54cf287e з прокиданням портів 3000:80",
  },
  {
    stepNumber: 4,
    title: "Перевірка роботи веб-додатку «My Course Goal» у браузері",
    description:
      "Відкриваємо у браузері адресу http://34.158.230.246:3000 та бачимо інтерактивну сторінку додатку «My Course Goal» із поточною ціллю «Learn Docker!» та формою для її оновлення.",
    image: img4,
    alt: "Веб-додаток My Course Goal, відкритий у браузері за зовнішньою IP-адресою",
  },
];

const Lesson22: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 22. Збірка образу, мапінг портів та запуск веб-додатку в контейнері
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми збираємо Docker-образ на основі створеного раніше{" "}
        <code>Dockerfile</code>, перевіряємо його параметри в системі та
        запускаємо контейнер із прокиданням портів.
      </LessonIntro>
      <LessonIntro>
        Оскільки всередині контейнера сервер працює на порту <code>80</code>, а
        зовнішній доступ на віртуальній машині налаштовано через порт{" "}
        <code>3000</code>, ми зв’язуємо їх прапорцем <code>-p 3000:80</code> і
        тестуємо готовий веб-інтерфейс у браузері.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson22;
