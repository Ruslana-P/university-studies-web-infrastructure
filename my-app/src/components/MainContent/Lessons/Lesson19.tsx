import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

// Переконайтеся, що назви та шлях до файлів відповідають вашій папці images
import img1 from "./images/lesson19/1.png";
import img2 from "./images/lesson19/2.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Запуск зовнішнього готового образу node в інтерактивному режимі",
    description:
      "Використовуємо прапорці -it (інтерактивний термінал) для запуску офіційного образу node з Docker Hub. Оскільки локально образу node:latest ще немає, Docker автоматично завантажує всі його шари та відкриває інтерактивну консоль Node.js (v26.13.1), де ми виконуємо тестовий вираз 1+1 і виходимо за допомогою Ctrl+C.",
    command: "sudo docker run -it node",
    image: img1,
    alt: "Завантаження офіційного образу node та запуск інтерактивної консолі Node.js всередині контейнера",
  },
  {
    stepNumber: 2,
    title: "Перевірка відсутності Node.js на хост-машині",
    description:
      "Одразу після виходу з контейнера виконуємо команду node -v безпосередньо в терміналі віртуальної машини Ubuntu. Система повідомляє «Command 'node' not found» — це наочно доводить, що середовище виконання Node.js повністю ізольоване всередині контейнера і не потребує встановлення на саму операційну систему.",
    command: "node -v",
    image: img1,
    alt: "Повідомлення Command 'node' not found у терміналі Ubuntu, що підтверджує роботу Node.js лише в контейнері",
  },
  {
    stepNumber: 3,
    title: "Перевірка списку всіх контейнерів після завершення роботи",
    description:
      "Перевіряємо список усіх контейнерів за допомогою прапорця -a. Оскільки інтерактивний процес Node.js усередині контейнера (dreamy_elion на базі образу node) був завершений, контейнер автоматично зупинився і перейшов у статус Exited (0), але залишився в системі.",
    command: "sudo docker ps -a",
    image: img2,
    alt: "Вивід команди sudo docker ps -a зі зупиненим контейнером на базі образу node",
  },
];

const Lesson19: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 19. Використання готових зовнішніх образів (External Pre-built
        Images)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розглядаємо роботу з готовими зовнішніми образами з
        реєстру Docker Hub без створення власного Dockerfile. На прикладі
        офіційного образу <strong>node</strong> ми запускаємо інтерактивний
        контейнер за допомогою прапорців <code>-it</code>.
      </LessonIntro>
      <LessonIntro>
        Головна перевага такого підходу полягає в повній ізоляції середовища:
        Node.js успішно запускається та виконує код усередині контейнера, навіть
        попри те, що на самій віртуальній машині Ubuntu він взагалі не
        встановлений.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson19;
