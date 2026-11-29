import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

// Переконайтеся, що назви та шлях до файлів відповідають вашій папці images
import img1 from "./images/lesson31/1.png";
import img2 from "./images/lesson31/2.png";
import img3 from "./images/lesson31/3.png";
import img4 from "./images/lesson31/4.png";
import img5 from "./images/lesson31/5.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Створення Dockerfile для інтерактивного Python-додатку",
    description:
      "У директорії проєкту (lesson31/python-app-starting-setup) створюємо файл Dockerfile: беремо легковаговий образ python:3.12-slim, встановлюємо робочу директорію /app, копіюємо вихідний код та задаємо команду запуску скрипта генератора випадкових чисел python rng.py.",
    command: `cat <<EOF > Dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY . /app
CMD ["python", "rng.py"]
EOF`,
    image: img1,
    alt: "Створення Dockerfile для Python-додатку rng.py",
  },
  {
    stepNumber: 2,
    title: "Збірка Docker-образу lesson-31-python-app",
    description:
      "Виконуємо збірку образу з поточної директорії, надаючи йому тег lesson-31-python-app. Docker завантажує шари базового образу python:3.12-slim та пакує файли додатку.",
    command: "sudo docker build -t lesson-31-python-app .",
    image: img2,
    alt: "Процес збірки образу lesson-31-python-app з базовим шаром python:3.12-slim",
  },
  {
    stepNumber: 3,
    title: "Перевірка створеного образу у списку локальних образів",
    description:
      "Перевіряємо список образів командою sudo docker images — у таблиці з'явився новий компактний образ lesson-31-python-app:latest з ідентифікатором 9f60bee09356.",
    command: "sudo docker images",
    image: img3,
    alt: "Образ lesson-31-python-app:latest із ID 9f60bee09356 у списку локальних образів",
  },
  {
    stepNumber: 4,
    title: "Запуск нового контейнера в інтерактивному режимі (docker run -it)",
    description:
      "Запускаємо контейнер із прапорцями -i (--interactive, тримає стандартний потік введення STDIN відкритим) та -t (--tty, виділяє псевдотермінал). Завдяки комбінації -it програма успішно приймає введені користувачем межі діапазону (1 та 33) і виводить згенероване випадкове число (10).",
    command: "sudo docker run -it 9f60bee09356",
    image: img4,
    alt: "Інтерактивне введення чисел у контейнері, запущеному через docker run -it",
  },
  {
    stepNumber: 5,
    title:
      "Повторний інтерактивний запуск зупиненого контейнера (docker start -a -i)",
    description:
      "Після завершення скрипта контейнер 9ddcf1e72277 (elated_moore) перейшов у стан Exited (0). Щоб запустити його повторно з можливістю вводити дані з клавіатури, поєднуємо прапорці -a (attach — підключення виводу) та -i (interactive — підключення введення): вводимо числа 3 та 5 і отримуємо результат 3.",
    command: "sudo docker ps -a && sudo docker start -a -i 9ddcf1e72277",
    image: img5,
    alt: "Повторний запуск зупиненого контейнера 9ddcf1e72277 командою docker start -a -i",
  },
];

const Lesson31: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 31. Інтерактивний режим роботи з контейнерами (-it та -a -i)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розглядаємо запуск консольних додатків, які потребують
        введення даних від користувача під час виконання, на прикладі
        Python-скрипта <code>rng.py</code>.
      </LessonIntro>
      <LessonIntro>
        За замовчуванням Docker-контейнери не приймають ввід із клавіатури, тому
        ми на практиці розбираємо комбінацію прапорців <code>-it</code> для
        команди <code>docker run</code> при створенні нового контейнера, а також
        прапорці <code>-a -i</code> для команди <code>docker start</code> при
        повторному запуску вже зупиненого контейнера.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson31;
