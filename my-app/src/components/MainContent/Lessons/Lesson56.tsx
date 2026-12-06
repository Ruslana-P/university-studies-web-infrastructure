import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson56/1.png";
import img2 from "./images/lesson56/2.png";
import img3 from "./images/lesson56/3.png";
import img4 from "./images/lesson56/4.png";
import img5 from "./images/lesson56/5.png";
import img6 from "./images/lesson56/6.png";
import img7 from "./images/lesson56/7.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title:
      "Спроба запуску контейнера з Read-Only Bind Mount та помилка створення точки монтування",
    description:
      "Запускаємо контейнер із монтуванням коду в режимі лише для читання (:ro) та анонімними томами для /app/temp і /app/node_modules. Docker повертає помилку «mkdirat .../app/temp: read-only file system», оскільки директорії temp не було на хості, а через режим :ro Docker не може створити її всередині /app.",
    command:
      "sudo docker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback -v /home/pavliuk_ruslana_zpizp41/university-studies-web-infrastructure-course-materials/lesson44:/app:ro -v /app/temp -v /app/node_modules feedback-node:volumes",
    image: img1,
    alt: "Помилка read-only file system під час монтування /app/temp поверх :ro директорії",
  },
  {
    stepNumber: 2,
    title: "Успішний запуск контейнера з Read-Only захистом коду",
    description:
      "Після створення папки temp на хості повторно запускаємо контейнер із прапорцем :ro для директорії додатку. Контейнер успішно стартує: код захищений від випадкового перезапису зсередини контейнера, а папки /app/feedback, /app/temp та /app/node_modules залишаються відкритими для запису.",
    command:
      "sudo docker run -d -p 3000:80 --rm --name feedback-app -v feedback:/app/feedback -v /home/pavliuk_ruslana_zpizp41/university-studies-web-infrastructure-course-materials/lesson44:/app:ro -v /app/temp -v /app/node_modules feedback-node:volumes",
    image: img2,
    alt: "Успішний запуск контейнера feedback-app у режимі read-only",
  },
  {
    stepNumber: 3,
    title: "Огляд команд керування томами (docker volume --help)",
    description:
      "Викликаємо довідку для групи команд docker volume. Основні підкоманди дозволяють створювати томи (create), переглядати детальну інформацію (inspect), виводити список (ls), очищати невикористані томи (prune) та видаляти конкретні томи (rm).",
    command: "sudo docker volume --help",
    image: img3,
    alt: "Вивід довідки sudo docker volume --help",
  },
  {
    stepNumber: 4,
    title: "Перегляд списку всіх активних томів",
    description:
      "Виводимо перелік наявних томів у системі: бачимо два анонімні томи з довгими хеш-іменами (створені для /app/temp та /app/node_modules) та наш іменований том feedback.",
    command: "sudo docker volume ls",
    image: img4,
    alt: "Список анонімних та іменованих томів у виводі docker volume ls",
  },
  {
    stepNumber: 5,
    title: "Перевірка параметрів створення тому (docker volume create --help)",
    description:
      "Переглядаємо опції команди docker volume create, за допомогою якої можна заздалегідь створити іменований том перед запуском контейнера та задати для нього драйвер або метадані (labels).",
    command: "sudo docker volume create --help",
    image: img5,
    alt: "Довідка команди sudo docker volume create --help",
  },
  {
    stepNumber: 6,
    title: "Інспектування іменованого тому feedback",
    description:
      "Отримуємо детальну конфігурацію тому feedback у форматі JSON: бачимо дату створення, драйвер local та реальний шлях на хост-машині (Mountpoint: /var/lib/docker/volumes/feedback/_data), де фізично зберігаються файли.",
    command: "sudo docker inspect feedback",
    image: img6,
    alt: "Детальна інформація про том feedback через docker inspect",
  },
  {
    stepNumber: 7,
    title: "Захист від видалення активного тому (docker volume rm)",
    description:
      "Намагаємося видалити том feedback під час роботи контейнера. Docker блокує операцію з помилкою «volume is in use», захищаючи дані від видалення, поки том підключений хоча б до одного активного контейнера.",
    command: "sudo docker volume rm feedback",
    image: img7,
    alt: "Помилка volume is in use при спробі видалити активний том feedback",
  },
];

const Lesson56: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 56. Read-Only Volumes та керування томами через Docker CLI
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми поєднуємо <strong>Read-Only Bind Mounts</strong> (
        <code>:ro</code>) для захисту вихідного коду від змін зсередини
        контейнера та вивчаємо базові команди керування життєвим циклом томів у{" "}
        <strong>Docker CLI</strong> (<code>ls</code>, <code>create</code>,{" "}
        <code>inspect</code>, <code>rm</code>, <code>prune</code>).
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />

      <LessonIntro>
        <strong>Підсумок:</strong> ми налаштували безпечну конфігурацію
        монтування (код доступний лише для читання, а робочі директорії — для
        запису) та перевірили, як інспектувати фізичне розташування томів на
        хості й керувати їх видаленням. Варто пам’ятати, що анонімні томи
        автоматично видаляються разом із контейнером (за наявності прапорця{" "}
        <code>--rm</code>), тоді як іменовані томи потрібно видаляти вручну
        через <code>docker volume rm</code> або <code>docker volume prune</code>{" "}
        після зупинки контейнера.
      </LessonIntro>
    </LessonContainer>
  );
};

export default Lesson56;
