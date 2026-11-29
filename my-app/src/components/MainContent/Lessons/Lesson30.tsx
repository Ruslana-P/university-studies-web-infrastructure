import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

// Переконайтеся, що назви та шлях до файлів відповідають вашій папці images
import img1 from "./images/lesson30/1.png";
import img2 from "./images/lesson30/2.png";
import img3 from "./images/lesson30/3.png";
import img4 from "./images/lesson30/4.png";
import img5 from "./images/lesson30/5.png";
import img6 from "./images/lesson30/6.png";
import img7 from "./images/lesson30/7.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Перевірка запущених контейнерів (docker ps)",
    description:
      "Виконуємо команду sudo docker ps, щоб переглянути список лише активних контейнерів у системі. У виводі відображається запущений контейнер із ID 7a6364ab293d (ім'я boring_varahamihira), створений на базі образу 125a54cf287e з прокиданням порту 3000->80.",
    command: "sudo docker ps",
    image: img1,
    alt: "Вивід команди sudo docker ps із активним контейнером 7a6364ab293d",
  },
  {
    stepNumber: 2,
    title: "Перегляд усіх контейнерів у системі (docker ps -a)",
    description:
      "Додаємо прапорець -a (--all) до команди docker ps, щоб побачити абсолютно всі контейнери — як запущені, так і зупинені раніше.",
    command: "sudo docker ps -a",
    image: img2,
    alt: "Вивід команди sudo docker ps -a для перегляду всіх контейнерів",
  },
  {
    stepNumber: 3,
    title: "Вивчення довідки та параметрів команди (docker ps --help)",
    description:
      "Викликаємо вбудовану документацію через прапорець --help, щоб ознайомитися з псевдонімами команди та додатковими опціями фільтрації й форматування виводу (-a, -f, -n, -l, -q, -s).",
    command: "sudo docker ps --help",
    image: img3,
    alt: "Довідка по команді docker ps --help зі списком доступних опцій",
  },
  {
    stepNumber: 4,
    title: "Запуск існуючого контейнера у фоновому режимі (docker start)",
    description:
      "Запускаємо вже створений контейнер за його ID командою sudo docker start 7a6364ab293d. На відміну від docker run, команда docker start за замовчуванням запускає контейнер у фоновому режимі (detached) і одразу повертає керування терміналом, що підтверджує перевірка через sudo docker ps.",
    command: "sudo docker start 7a6364ab293d && sudo docker ps",
    image: img4,
    alt: "Запуск контейнера 7a6364ab293d у фоновому режимі та перевірка через docker ps",
  },
  {
    stepNumber: 5,
    title: "Зупинка працюючого контейнера (docker stop)",
    description:
      "Зупиняємо контейнер командою sudo docker stop 7a6364ab293d. Повторний виклик sudo docker ps показує порожній список активних контейнерів — процес успішно завершено, але сам контейнер зберігається в пам'яті для подальшого перезапуску.",
    command: "sudo docker stop 7a6364ab293d && sudo docker ps",
    image: img5,
    alt: "Зупинка контейнера 7a6364ab293d та порожній вивід docker ps",
  },
  {
    stepNumber: 6,
    title: "Перегляд журналів виводу контейнера (docker logs)",
    description:
      "Використовуємо команду sudo docker logs 7a6364ab293d, щоб переглянути історію повідомлень (stdout/stderr), які генерував додаток усередині контейнера під час роботи у фоновому режимі.",
    command: "sudo docker logs 7a6364ab293d",
    image: img6,
    alt: "Перегляд логів контейнера 7a6364ab293d через команду docker logs",
  },
  {
    stepNumber: 7,
    title: "Запуск контейнера у приєднаному режимі (docker start -a)",
    description:
      "Повторно запускаємо зупинений контейнер, додавши прапорець -a (--attach). Це підключає поточний термінал до потоку виводу контейнера (attached mode), блокуючи командний рядок для спостереження за роботою сервера в реальному часі.",
    command: "sudo docker start -a 7a6364ab293d",
    image: img7,
    alt: "Запуск контейнера 7a6364ab293d з прапорцем -a у приєднаному режимі",
  },
];

const Lesson30: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 30. Дослідження базових команд для керування контейнерами
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми детально розбираємо життєвий цикл уже створеного
        Docker-контейнера та основні CLI-команди для моніторингу й керування
        ним: <code>docker ps</code>, <code>docker start</code>,{" "}
        <code>docker stop</code> та <code>docker logs</code>.
      </LessonIntro>
      <LessonIntro>
        Окрема увага приділяється різниці між фоновим (<em>detached</em>) та
        приєднаним (<em>attached</em>) режимами роботи: як повторно запускати
        зупинені контейнери без створення нових копій, переглядати їхній стан у
        системі та читати журнали виконання.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson30;
