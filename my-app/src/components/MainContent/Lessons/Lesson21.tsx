import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

// Переконайтеся, що назви та шлях до файлів відповідають вашій папці images
import img1 from "./images/lesson21/1.png";
import img2 from "./images/lesson21/2.png";
import img3 from "./images/lesson21/3.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Завантаження стартового коду з GitHub-репозиторію",
    description:
      "Клонуємо власний GitHub-репозиторій на віртуальну машину, куди попередньо були скопійовані стартові файли проєкту з матеріалів курсу Udemy.",
    command:
      "git clone https://github.com/Ruslana-P/university-studies-web-infrastructure-course-materials.git",
    image: img1,
    alt: "Клонування репозиторію зі стартовими матеріалами курсу через git clone",
  },
  {
    stepNumber: 2,
    title: "Перехід до робочої директорії проєкту",
    description:
      "Переходимо всередину завантаженого репозиторію безпосередньо до папки з початковою конфігурацією додатку (lesson20/nodejs-app-starting-setup), де будемо налаштовувати контейнеризацію.",
    command:
      "cd ./university-studies-web-infrastructure-course-materials/lesson20/nodejs-app-starting-setup",
    image: img2,
    alt: "Перехід у робочу директорію проєкту nodejs-app-starting-setup",
  },
  {
    stepNumber: 3,
    title: "Створення Dockerfile для збірки власного образу",
    description:
      "У директорії проєкту створюємо файл Dockerfile: задаємо базовий образ node, встановлюємо робочу директорію /app, копіюємо файли проєкту, встановлюємо залежності через npm install, відкриваємо порт 80 та вказуємо команду запуску сервера node server.js.",
    command: `cat << 'EOF' > Dockerfile
FROM node

WORKDIR /app

COPY . /app

RUN npm install

EXPOSE 80

CMD ["node", "server.js"]
EOF`,
    image: img3,
    alt: "Створення файлу Dockerfile для додатку nodejs-app-starting-setup",
  },
];

const Lesson21: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 21. Підготовка стартового проєкту та написання власного Dockerfile
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми беремо готовий вихідний код навчального веб-додатку на
        Node.js, завантажуємо його на віртуальну машину з GitHub та переходимо
        до робочої директорії проєкту.
      </LessonIntro>
      <LessonIntro>
        Після підготовки файлів ми створюємо власний <code>Dockerfile</code>,
        який описує всі кроки для пакування додатку в контейнер: вибір базового
        образу, копіювання коду, встановлення залежностей, відкриття порту 80 та
        команду запуску сервера.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson21;
