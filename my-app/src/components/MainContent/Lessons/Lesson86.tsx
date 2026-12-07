import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson86/1.png";
import img2 from "./images/lesson86/2.png";
import img3 from "./images/lesson86/3.png";
import img4 from "./images/lesson86/4.png";
import img5 from "./images/lesson86/5.png";
import img6 from "./images/lesson86/6.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Запуск MongoDB з іменованим томом (Volume) та автентифікацією",
    description:
      "Розгортаємо контейнер mongodb у мережі goals-net із підключенням іменованого тому data:/data/db для збереження даних після перезапуску (--rm) та задаємо облікові дані адміністратора через змінні середовища MONGO_INITDB_ROOT_USERNAME і MONGO_INITDB_ROOT_PASSWORD.",
    command:
      "sudo docker run --name mongodb -v data:/data/db --rm -d --network goals-net -e MONGO_INITDB_ROOT_USERNAME=max -e MONGO_INITDB_ROOT_PASSWORD=secret mongo",
    image: img1,
    alt: "Запуск контейнера mongodb зі збереженням даних у том data та налаштуванням змінних середовища",
  },
  {
    stepNumber: 2,
    title: "Оновлення рядка підключення Mongoose з урахуванням авторизації",
    description:
      "Додаємо логін, пароль та параметр authSource=admin у рядок підключення до бази даних у коді бекенду: 'mongodb://max:secret@mongodb:27017/course-goals?authSource=admin'.",
    image: img2,
    alt: "Рядок підключення mongoose.connect із обліковими даними max:secret та параметром authSource=admin",
  },
  {
    stepNumber: 3,
    title: "Перезбірка образу бекенду з новими налаштуваннями БД",
    description:
      "Перезбираємо Docker-образ goals-node у папці backend, щоб застосувати оновлений рядок підключення до захищеної бази даних.",
    command: "sudo docker build -t goals-node .",
    image: img3,
    alt: "Перезбірка образу goals-node у терміналі",
  },
  {
    stepNumber: 4,
    title: "Запуск оновленого контейнера бекенду",
    description:
      "Запускаємо контейнер goals-backend у мережі goals-net із публікацією порту 80:80 для перевірки підключення до авторизованої MongoDB.",
    command:
      "sudo docker run --name goals-backend --rm -d --network goals-net -p 80:80 goals-node",
    image: img4,
    alt: "Запуск контейнера goals-backend у мережі goals-net",
  },
  {
    stepNumber: 5,
    title: "Налаштування томів (Volumes) для бекенду та live-розробки",
    description:
      "Перезапускаємо goals-backend із трьома типами томів: bind mount для коду проєкту (для миттєвого оновлення під час розробки), іменований том logs:/app/logs для збереження файлів журналів та анонімний том /app/node_modules, щоб локальна папка не перезаписувала залежності всередині контейнера.",
    command:
      "sudo docker run --name goals-backend -v /home/pavliuk_ruslana_zpizp41/university-studies-web-infrastructure-course-materials/lesson80/backend/backend:/app -v logs:/app/logs -v /app/node_modules --rm -d --network goals-net -p 80:80 goals-node",
    image: img5,
    alt: "Запуск goals-backend із bind mount, іменованим томом logs та анонімним томом node_modules",
  },
  {
    stepNumber: 6,
    title: "Підключення Bind Mount для живого оновлення фронтенду",
    description:
      "Запускаємо контейнер goals-frontend із прив’язкою директорії вихідного коду frontend/src:/app/src. Тепер будь-які зміни у React-компонентах на хост-машині автоматично відображаються у браузері без перезбірки образу.",
    command:
      "sudo docker run -v /home/pavliuk_ruslana_zpizp41/university-studies-web-infrastructure-course-materials/lesson80/frontend/src:/app/src --name goals-frontend -it --rm -d -p 3000:3000 goals-react",
    image: img6,
    alt: "Запуск контейнера goals-frontend із підключенням bind mount для папки src",
  },
];

const Lesson86: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 86. Збереження даних (Volumes), безпека БД та середовище розробки
        (Bind Mounts)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми вдосконалюємо багатоконтейнерний додаток{" "}
        <strong>Course Goals</strong> для зручної розробки та надійного
        збереження даних: захищаємо <strong>MongoDB</strong> обліковими даними
        через змінні середовища (<code>ENV</code>), налаштовуємо{" "}
        <strong>іменовані томи</strong> для бази даних і логів бекенду, а також
        підключаємо <strong>Bind Mounts</strong> для автоматичного оновлення
        коду фронтенду та бекенду без перезбірки образів.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> поєднання різних типів томів дозволяє
        повністю підготувати багатоконтейнерний проєкт до зручної розробки:
        іменовані томи (<code>data</code>, <code>logs</code>) гарантують
        збереження даних БД та логів навіть після видалення контейнерів із
        прапорцем <code>--rm</code>, анонімний том захищає{" "}
        <code>node_modules</code> від перезапису, а <code>Bind Mounts</code>{" "}
        забезпечують миттєве застосування змін вихідного коду в реальному часі.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson86;
