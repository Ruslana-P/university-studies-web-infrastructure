import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

import img1 from "./images/lesson6/1.png";
import img2 from "./images/lesson6/2.png";
import img3 from "./images/lesson6/3.png";
import img4 from "./images/lesson6/4.png";
import img5 from "./images/lesson6/5.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Підготовка віртуальної машини та підключення по SSH",
    description:
      "У панелі керування Google Cloud (розділ VM instances) перевіряємо, що віртуальна машина docker-kubernetes-vm у зоні europe-central2-c запущена (зелена позначка статусу) та має зовнішню IP-адресу (34.158.230.246), після чого підключаємося до неї через кнопку SSH.",
    image: img1,
    alt: "Панель VM instances у Google Cloud із запущеною віртуальною машиною docker-kubernetes-vm",
  },
  {
    stepNumber: 2,
    title: "Оновлення списку пакетів та системи",
    description:
      "Після входу в термінал віртуальної машини оновлюємо індекси репозиторіїв Ubuntu та встановлюємо доступні оновлення системних пакетів, щоб підготувати середовище до роботи.",
    command: "sudo apt update && sudo apt upgrade -y",
    image: img2,
    alt: "Виконання команд sudo apt update та sudo apt upgrade у терміналі",
  },
  {
    stepNumber: 3,
    title: "Встановлення необхідних залежностей",
    description:
      "Встановлюємо утиліти та сертифікати (apt-transport-https, ca-certificates, curl, gnupg, lsb-release), які дозволяють системі безпечно завантажувати пакети по HTTPS та перевіряти цифрові підписи репозиторіїв.",
    command:
      "sudo apt install apt-transport-https ca-certificates curl gnupg lsb-release -y",
    image: img3,
    alt: "Встановлення базових залежностей перед інсталяцією Docker",
  },
  {
    stepNumber: 4,
    title: "Додавання офіційного GPG-ключа Docker",
    description:
      "Створюємо директорію /etc/apt/keyrings та завантажуємо офіційний GPG-ключ Docker, перетворюючи його у бінарний формат. Це гарантує автентичність пакетів, які встановлюватимуться з репозиторію Docker.",
    command:
      "sudo mkdir -p /etc/apt/keyrings && curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg",
    image: img4,
    alt: "Додавання GPG-ключа репозиторію Docker",
  },
  {
    stepNumber: 5,
    title: "Оновлення репозиторіїв та встановлення Docker Engine",
    description:
      "Після підключення офіційного репозиторію Docker повторно оновлюємо індекси пакетів та встановлюємо основні компоненти: docker-ce, docker-ce-cli, середовище виконання контейнерів containerd.io та плагін docker-compose-plugin.",
    command:
      "sudo apt update && sudo apt install docker-ce docker-ce-cli containerd.io docker-compose-plugin -y",
    image: img5,
    alt: "Встановлення пакетів Docker CE, containerd та Docker Compose",
  },
];

const Lesson6: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 6. Підготовка середовища та встановлення Docker
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розгортаємо робоче середовище та крок за кроком
        встановлюємо Docker Engine для подальшої роботи з контейнерами.
      </LessonIntro>
      <LessonIntro>
        Для виконання лабораторних робіт я обрала хмарну віртуальну машину в{" "}
        <strong>Google Cloud Platform</strong> на базі операційної системи{" "}
        <strong>Ubuntu</strong>. Це безпечно, оскільки всі експерименти з
        налаштуванням мережі, контейнерів та серверів відбуваються в
        ізольованому середовищі й не впливають на основний комп’ютер. Крім того,
        хмарна ВМ надає готовий статичний зовнішній IP для тестування
        веб-додатків у браузері, високу швидкість інтернету для завантаження
        образів, а Ubuntu має нативну підтримку Docker та велику кількість
        документації.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson6;
