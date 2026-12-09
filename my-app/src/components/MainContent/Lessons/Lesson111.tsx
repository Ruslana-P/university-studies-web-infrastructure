import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson111/1.png";
import img2 from "./images/lesson111/2.png";
import img3 from "./images/lesson111/3.png";
import img4 from "./images/lesson111/4.png";
import img5 from "./images/lesson111/5.png";
import img6 from "./images/lesson111/6.png";
import img7 from "./images/lesson111/7.png";
import img8 from "./images/lesson111/8.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Створення базового docker-compose.yaml та сервісу Nginx",
    description:
      "У файлі docker-compose.yaml описуємо перший сервіс — вебсервер server на базі образу nginx:stable-alpine, прокидаємо порт '8000:80' та монтуємо файл конфігурації ./nginx/nginx.conf у режимі лише для читання (:ro). Також окреслюємо структуру майбутніх сервісів (php, mysql, composer, artisan, npm).",
    image: img1,
    alt: "Базова конфігурація docker-compose.yaml із сервісом Nginx та планом сервісів",
  },
  {
    stepNumber: 2,
    title: "Створення директорії nginx та файлу конфігурації nginx.conf",
    description:
      "У корені проєкту lesson111 створюємо папку nginx, переходимо в неї та створюємо порожній конфігураційний файл nginx.conf.",
    command: "mkdir nginx && cd ./nginx/ && touch nginx.conf",
    image: img2,
    alt: "Створення папки nginx та файлу nginx.conf у терміналі",
  },
  {
    stepNumber: 3,
    title: "Налаштування маршрутизації PHP-запитів у nginx.conf",
    description:
      "Описуємо server-блок Nginx: вказуємо кореневу директорію /var/www/html/public, перенаправлення запитів на index.php та передачу обробки .php-файлів через FastCGI на контейнер php:9000.",
    image: img3,
    alt: "Конфігураційний файл nginx.conf із налаштуванням fastcgi_pass php:9000",
  },
  {
    stepNumber: 4,
    title: "Додавання сервісу PHP у docker-compose.yaml",
    description:
      "Розкоментовуємо та налаштовуємо сервіс php: вказуємо контекст збірки ./dockerfiles із кастомним файлом php.dockerfile та підключаємо bind mount ./src:/var/www/html:delegated для синхронізації коду додатку.",
    image: img4,
    alt: "Конфігурація сервісу php у файлі docker-compose.yaml",
  },
  {
    stepNumber: 5,
    title: "Створення php.dockerfile для середовища Laravel",
    description:
      "У файлі php.dockerfile описуємо образ на базі php:8.0-fpm-alpine, встановлюємо розширення pdo та pdo_mysql для роботи з базою даних, копіюємо вихідний код у /var/www/html та передаємо права власності користувачу www-data.",
    image: img5,
    alt: "Вміст файлу php.dockerfile із встановленням pdo_mysql та налаштуванням прав www-data",
  },
  {
    stepNumber: 6,
    title: "Створення директорії env та файлу mysql.env",
    description:
      "Створюємо окрему директорію env та файл mysql.env для ізольованого зберігання змінних середовища бази даних MySQL.",
    command: "mkdir env && cd ./env/ && touch mysql.env && nano mysql.env",
    image: img6,
    alt: "Створення папки env та відкриття файлу mysql.env у редакторі nano",
  },
  {
    stepNumber: 7,
    title: "Заповнення облікових даних у файлі mysql.env",
    description:
      "Прописуємо в mysql.env назву бази даних (MYSQL_DATABASE=homestead), ім’я користувача, пароль та пароль адміністратора root для автоматичної ініціалізації контейнера MySQL.",
    image: img7,
    alt: "Змінні середовища у файлі mysql.env",
  },
  {
    stepNumber: 8,
    title: "Підключення сервісу MySQL у docker-compose.yaml",
    description:
      "Додаємо секцію mysql у docker-compose.yaml із використанням офіційного образу mysql:5.7 та підключенням створеного файлу змінних середовища через директиви env_file: ./env/mysql.env.",
    image: img8,
    alt: "Конфігурація сервісу mysql у файлі docker-compose.yaml",
  },
];

const Lesson111: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 111. Проєктування багатоконтейнерного Laravel-середовища у Docker
        Compose (Nginx, PHP-FPM, MySQL)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розпочинаємо побудову комплексної інфраструктури для{" "}
        <strong>Laravel</strong>-додатку за допомогою{" "}
        <strong>Docker Compose</strong>. Ми налаштовуємо три базові сервіси:
        вебсервер <strong>Nginx</strong> із власним <code>nginx.conf</code>,
        інтерпретатор <strong>PHP-FPM</strong> на базі кастомного{" "}
        <code>php.dockerfile</code> із розширеннями <code>pdo_mysql</code> та
        базу даних <strong>MySQL 5.7</strong> із винесеними змінними середовища
        у файл <code>mysql.env</code>.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> ми заклали архітектурну основу для запуску
        PHP/Laravel-проєкту в контейнерах: <code>Nginx</code> приймає вхідні
        HTTP-запити на порту <code>8000</code> і перенаправляє PHP-скрипти через{" "}
        <code>fastcgi_pass php:9000</code> до контейнера <code>php</code>, який
        взаємодіє з <code>mysql</code> у спільній мережі Docker Compose.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson111;
