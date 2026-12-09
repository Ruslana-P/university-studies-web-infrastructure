import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson116/1.png";
import img2 from "./images/lesson116/2.png";
import img3 from "./images/lesson116/3.png";
import img4 from "./images/lesson116/4.png";
import img5 from "./images/lesson116/5.png";
import img6 from "./images/lesson116/6.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Створення файлу composer.dockerfile у директорії dockerfiles",
    description:
      "Переходимо у папку dockerfiles та створюємо новий файл composer.dockerfile для побудови утилітарного контейнера менеджменту PHP-залежностей Composer.",
    command:
      "cd ./dockerfiles/ && touch composer.dockerfile && nano composer.dockerfile",
    image: img1,
    alt: "Створення та відкриття composer.dockerfile у редакторі nano",
  },
  {
    stepNumber: 2,
    title:
      "Конфігурація образу Composer із фіксованою точкою входу (ENTRYPOINT)",
    description:
      'У composer.dockerfile беремо базовий образ composer:latest, встановлюємо робочу директорію WORKDIR /var/www/html та визначаємо ENTRYPOINT [ "composer", "--ignore-platform-reqs" ], щоб будь-які аргументи під час запуску контейнера автоматично передавалися утиліті composer.',
    image: img2,
    alt: "Вміст composer.dockerfile із налаштуванням ENTRYPOINT для Composer",
  },
  {
    stepNumber: 3,
    title: "Додавання утилітарного сервісу composer у docker-compose.yaml",
    description:
      "Описуємо сервіс composer у docker-compose.yaml: вказуємо контекст збірки ./dockerfiles із файлом composer.dockerfile та монтуємо директорію ./src:/var/www/html, щоб згенеровані файли проєкту зберігалися на хост-машині.",
    image: img3,
    alt: "Конфігурація сервісу composer у файлі docker-compose.yaml",
  },
  {
    stepNumber: 4,
    title: "Генерація нового Laravel-проєкту через docker compose run --rm",
    description:
      "Виконуємо одноразовий запуск сервісу composer із прапорцем --rm та аргументами create-project --prefer-dist laravel/laravel . — контейнер завантажує фреймворк Laravel у примонтовану папку ./src і автоматично видаляється після завершення.",
    command:
      "sudo docker compose run --rm composer create-project --prefer-dist laravel/laravel .",
    image: img4,
    alt: "Створення проєкту Laravel за допомогою утилітарного сервісу composer у Docker Compose",
  },
  {
    stepNumber: 5,
    title:
      "Перевірка згенерованої структури Laravel у локальній директорії src",
    description:
      "Переходимо у папку ./src на хост-машині та переконуємося, що всі стандартні директорії та файли Laravel (app, artisan, composer.json, package.json, public, routes, vendor) успішно створені.",
    command: "cd ./src && ls",
    image: img5,
    alt: "Список згенерованих файлів і директорій Laravel у папці src",
  },
  {
    stepNumber: 6,
    title:
      "Налаштування утилітарних сервісів artisan та npm у docker-compose.yaml",
    description:
      'Додаємо до docker-compose.yaml ще два допоміжні сервіси: artisan (на базі php.dockerfile із точкою входу ["php", "/var/www/html/artisan"]) для виконання консольних команд Laravel та npm (на базі node:14 із working_dir: /var/www/html та entrypoint: ["npm"]) для роботи з фронтенд-залежностями.',
    image: img6,
    alt: "Конфігурація утилітарних сервісів artisan та npm у docker-compose.yaml",
  },
];

const Lesson116: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 116. Утилітарні сервіси в Docker Compose: ініціалізація Laravel
        через Composer, Artisan та NPM
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми інтегруємо <strong>утилітарні контейнери</strong>{" "}
        безпосередньо у <code>docker-compose.yaml</code> для повноцінної
        розробки на <strong>Laravel</strong> без локального встановлення PHP,
        Composer чи Node.js. Використовуючи інструкцію <code>ENTRYPOINT</code>,
        ми налаштовуємо сервіси <strong>composer</strong>,{" "}
        <strong>artisan</strong> та <strong>npm</strong> і розгортаємо чистий
        проєкт Laravel командою <code>docker compose run --rm</code>.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> опис утилітарних сервісів із параметром{" "}
        <code>entrypoint</code> у <code>docker-compose.yaml</code> перетворює{" "}
        <code>docker compose run --rm</code> на зручний інтерфейс для будь-яких
        CLI-інструментів розробки (<code>composer</code>,{" "}
        <code>php artisan</code>, <code>npm</code>), які працюють зі спільним
        кодом проєкту в <code>./src</code> у повністю ізольованому середовищі.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson116;
