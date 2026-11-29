import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

// Переконайтеся, що назва та шлях до файлу відповідають вашій папці images
import img1 from "./images/lesson33/1.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Запуск контейнера з прапорцем --rm та перевірка автовидалення",
    description:
      "Запускаємо контейнер у фоновому режимі (-d) із прокиданням портів (-p 3000:80) та додаємо прапорець --rm на базі образу cc010142cd2e. Перевірка через sudo docker ps -a показує активний контейнер df4405c69f2e (exciting_gates). Одразу після його зупинки командою sudo docker stop df4405c69f2e повторний виклик sudo docker ps -a повертає порожній список — завдяки опції --rm Docker автоматично видалив контейнер без необхідності викликати docker rm вручну.",
    command:
      "sudo docker run -p 3000:80 -d --rm cc010142cd2e && sudo docker ps -a && sudo docker stop df4405c69f2e && sudo docker ps -a",
    image: img1,
    alt: "Запуск контейнера з прапорцем --rm та його автоматичне видалення після зупинки через docker stop",
  },
];

const Lesson33: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 33. Автоматичне видалення контейнера після зупинки (опція --rm)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розглядаємо прапорець <code>--rm</code> для команди{" "}
        <code>docker run</code>, який дозволяє автоматично видаляти одноразові
        або тестові контейнери одразу після завершення їхньої роботи чи зупинки.
      </LessonIntro>
      <LessonIntro>
        Використання <code>--rm</code> позбавляє необхідності постійно чистити
        систему від зупинених контейнерів вручну за допомогою{" "}
        <code>docker rm</code> або <code>docker container prune</code>, що
        особливо зручно під час розробки та швидкого тестування змін.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson33;
