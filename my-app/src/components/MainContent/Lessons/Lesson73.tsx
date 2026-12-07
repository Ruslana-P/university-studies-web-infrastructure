import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson73/1.png";
import img2 from "./images/lesson73/2.png";
import img3 from "./images/lesson73/3.png";
import img4 from "./images/lesson73/4.png";
import img5 from "./images/lesson73/5.png";
import img6 from "./images/lesson73/6.png";
import img7 from "./images/lesson73/7.png";
import img8 from "./images/lesson73/8.png";
import img9 from "./images/lesson73/9.png";
import img10 from "./images/lesson73/10.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Запуск бази даних MongoDB в окремому контейнері",
    description:
      "Завантажуємо офіційний образ mongo з Docker Hub та запускаємо базу даних у фоновому режимі під іменем mongo-db.",
    command: "sudo docker run -d --name mongo-db mongo",
    image: img1,
    alt: "Завантаження образу mongo та запуск контейнера mongo-db",
  },
  {
    stepNumber: 2,
    title: "Інспектування контейнера mongo-db",
    description:
      "Використовуємо команду docker inspect mongo-db, щоб перевірити статус запущеного контейнера та отримати його мережеві налаштування.",
    command: "sudo docker inspect mongo-db",
    image: img2,
    alt: "Вивід команди docker inspect mongo-db зі статусом running",
  },
  {
    stepNumber: 3,
    title: "Визначення внутрішньої IP-адреси контейнера БД",
    description:
      "У розділі NetworkSettings результату інспектування знаходимо внутрішню IP-адресу контейнера MongoDB — 172.17.0.2.",
    image: img3,
    alt: "IPAddress 172.17.0.2 у мережевих налаштуваннях контейнера mongo-db",
  },
  {
    stepNumber: 4,
    title: "Ручне підключення за IP-адресою в коді",
    description:
      "Прописуємо знайдену IP-адресу напряму в рядку підключення Mongoose ('mongodb://172.17.0.2:27017/swfavorites'). Це робочий, але незручний підхід, оскільки IP-адреса може змінитися після перезапуску контейнера.",
    image: img4,
    alt: "Рядок підключення mongoose.connect із жорстко вказаною IP-адресою",
  },
  {
    stepNumber: 5,
    title: "Перезбірка образу додатку з оновленою адресою",
    description:
      "Після зміни рядка підключення заново збираємо Docker-образ favorite-node.",
    command: "sudo docker build -t favorite-node .",
    image: img5,
    alt: "Перезбірка образу favorite-node у терміналі",
  },
  {
    stepNumber: 6,
    title: "Запуск контейнера додатку та перевірка зв'язку з БД",
    description:
      "Запускаємо контейнер favorite на порту 3000. Контейнер успішно підключається до mongo-db за IP-адресою та продовжує стабільно працювати.",
    command:
      "sudo docker run --name favorite -d --rm -p 3000:3000 favorite-node",
    image: img6,
    alt: "Успішний запуск контейнера favorite",
  },
  {
    stepNumber: 7,
    title: "Тестування ендпоінту /favorites у Postman",
    description:
      "Надсилаємо GET-запит на localhost:3000/favorites і отримуємо відповідь 200 OK із порожнім масивом збережених елементів — зв'язок між двома контейнерами працює.",
    image: img7,
    alt: "Успішний GET-запит до localhost:3000/favorites у Postman",
  },
  {
    stepNumber: 8,
    title: "Створення власної Docker-мережі та запуск БД у ній",
    description:
      "Щоб не залежати від динамічних IP-адрес, створюємо ізольовану мережу favorites-net та запускаємо контейнер mongo-db із прапорцем --network favorites-net.",
    command:
      "sudo docker network create favorites-net && sudo docker run -d --name mongo-db --network favorites-net mongo",
    image: img8,
    alt: "Створення мережі favorites-net та запуск mongo-db у цій мережі",
  },
  {
    stepNumber: 9,
    title: "Підключення до БД за іменем контейнера в коді",
    description:
      "Замінюємо IP-адресу в mongoose.connect на ім'я контейнера бази даних — 'mongodb://mongo-db:27017/swfavorites'. У межах однієї користувацької мережі вбудований DNS Docker автоматично перетворює ім'я контейнера на його актуальну IP-адресу.",
    image: img9,
    alt: "Оновлення mongoose.connect для використання імені контейнера mongo-db",
  },
  {
    stepNumber: 10,
    title: "Запуск додатку в спільній мережі favorites-net",
    description:
      "Після перезбірки образу запускаємо контейнер favorite у тій самій мережі (--network favorites-net). Тепер обидва контейнери вільно взаємодіють за іменами без ручного пошуку IP.",
    command:
      "sudo docker run --name favorite -d --rm -p 3000:3000 --network favorites-net favorite-node",
    image: img10,
    alt: "Запуск контейнера favorite у мережі favorites-net",
  },
];

const Lesson73: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 73. Міжконтейнерна взаємодія та створення Docker-мереж (Networks)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми виносимо базу даних <strong>MongoDB</strong> в окремий
        контейнер і розглядаємо два способи налагодження зв’язку між двома
        контейнерами (Node.js-додатком та БД): спочатку через пряму внутрішню{" "}
        <strong>IP-адресу</strong> контейнера, а потім — через створення
        користувацької <strong>Docker-мережі</strong> (
        <code>docker network</code>), яка дозволяє контейнерам звертатися один
        до одного за іменами.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> хоча контейнери в мережі за замовчуванням (
        <code>bridge</code>) можуть спілкуватися за допомогою внутрішніх
        IP-адрес, цей підхід є крихким через динамічну зміну IP. Створення
        власної мережі через <code>docker network create</code> та запуск
        контейнерів із прапорцем <code>--network</code> вмикає автоматичну
        DNS-резолюцію за іменами контейнерів, що є стандартом для
        багатоконтейнерних додатків.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson73;
