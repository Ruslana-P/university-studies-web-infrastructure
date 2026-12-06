import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson51/1.png";
import img2 from "./images/lesson51/2.png";
import img3 from "./images/lesson51/3.png";
import img4 from "./images/lesson51/4.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Спроба підключення Bind Mount та помилка відносного шляху",
    description:
      "Під час першої спроби запуску контейнера з Bind Mount замість абсолютного шляху всередині контейнера було вказано відносний (app замість /app). Docker повернув помилку «invalid mount path: 'app' mount path must be absolute», оскільки шлях монтування в контейнері завжди має починатися з кореневої директорії (/).",
    command:
      "sudo docker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback -v /home/pavliuk_ruslana_zpizp41/university-studies-web-infrastructure-course-materials/lesson44:app feedback-node:volumes",
    image: img1,
    alt: "Помилка Docker через вказання відносного шляху монтування app замість /app",
  },
  {
    stepNumber: 2,
    title: "Виправлення шляху та перевірка початкового стану сторінки",
    description:
      "Виправляємо шлях монтування на :/app (також для зручності можна використовувати $(pwd):/app) і запускаємо контейнер. Відкриваємо додаток у браузері — бачимо початковий заголовок форми «Your Feedback».",
    command:
      "sudo docker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback -v $(pwd):/app feedback-node:volumes",
    image: img2,
    alt: "Початковий вигляд веб-сторінки із заголовком Your Feedback",
  },
  {
    stepNumber: 3,
    title: "Редагування вихідного коду на хост-машині",
    description:
      "Відкриваємо HTML-шаблон сторінки на віртуальній машині та змінюємо заголовок <h2> із «Your Feedback» на «Your Feedback is here» без зупинки контейнера та перезбірки Docker-образу.",
    image: img3,
    alt: "Зміна тексту заголовка у файлі feedback.html на хості",
  },
  {
    stepNumber: 4,
    title: "Миттєве відображення змін у запущеному контейнері",
    description:
      "Оновлюємо сторінку в браузері — заголовок одразу змінився на «Your Feedback is here». Завдяки Bind Mount директорія проєкту на хості напряму пов’язана з папкою /app усередині контейнера, тому всі зміни коду підтягуються в реальному часі.",
    image: img4,
    alt: "Оновлена веб-сторінка в браузері із заголовком Your Feedback is here",
  },
];

const Lesson51: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 51. Використання Bind Mounts для розробки в реальному часі
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розбираємо <strong>Bind Mounts</strong> — механізм,
        який дозволяє прив’язати конкретну папку на хост-машині безпосередньо до
        директорії всередині контейнера. На відміну від звичайних{" "}
        <strong>Volumes</strong>, якими повністю керує Docker, шлях до{" "}
        <strong>Bind Mount</strong> ми задаємо самостійно, що ідеально підходить
        для локальної розробки: будь-які зміни у вихідному коді одразу стають
        доступними в контейнері без необхідності щоразу перезбирати образ
        командою <code>docker build</code>.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> ми успішно поєднали іменований том{" "}
        <code>feedback</code> для збереження даних користувачів та{" "}
        <strong>Bind Mount</strong> для директорії з кодом (<code>/app</code>).
        Тепер зміни у файлах на хості миттєво відображаються у запущеному
        додатку, що значно прискорює процес розробки та тестування.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson51;
