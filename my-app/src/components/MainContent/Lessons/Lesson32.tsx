import React from "react";
import { LessonContainer, LessonTitle, LessonIntro } from "./styles";
import LessonStepsList, { type LessonStep } from "./LessonStepsList";

// Переконайтеся, що назви та шлях до файлів відповідають вашій папці images
import img1 from "./images/lesson32/1.png";
import img2 from "./images/lesson32/2.png";
import img3 from "./images/lesson32/3.png";
import img4 from "./images/lesson32/4.png";

const lessonSteps: LessonStep[] = [
  {
    stepNumber: 1,
    title: "Видалення окремого контейнера (docker rm)",
    description:
      "Перевіряємо список усіх контейнерів (sudo docker ps -a) та видаляємо зупинений контейнер 9ddcf1e72277 командою sudo docker rm 9ddcf1e72277. Спроба повторно запустити його повертає помилку «Error response from daemon: No such container», що підтверджує остаточне видалення контейнера із системи[cite: 25].",
    command:
      "sudo docker rm 9ddcf1e72277 && sudo docker start -a -i 9ddcf1e72277",
    image: img1,
    alt: "Видалення контейнера 9ddcf1e72277 командою docker rm та перевірка його відсутності",
  },
  {
    stepNumber: 2,
    title: "Очищення невикористовуваних шарів образів (docker image prune)",
    description:
      "Виконуємо команду sudo docker image prune (звертаємо увагу на однину «image», оскільки «docker images prune» сприймає слово prune як фільтр назви). Після підтвердження [y] Docker видаляє всі так звані dangling images — нетеговані проміжні шари, що залишилися після попередніх збірок, звільняючи місце на диску[cite: 22].",
    command: "sudo docker image prune",
    image: img2,
    alt: "Очищення невикористовуваних образів (dangling images) командою sudo docker image prune",
  },
  {
    stepNumber: 3,
    title: "Масове видалення зупинених контейнерів (docker container prune)",
    description:
      "Щоб не видаляти кожен зупинений контейнер окремо, використовуємо команду sudo docker container prune. Docker видаляє всі контейнери зі статусом Exited (наприклад, 7a6364ab293d), залишаючи недоторканими ті, що зараз працюють (reverent_morse)[cite: 24].",
    command: "sudo docker container prune",
    image: img3,
    alt: "Масове видалення всіх зупинених контейнерів за допомогою docker container prune",
  },
  {
    stepNumber: 4,
    title: "Видалення конкретного образу за його ID (docker rmi)",
    description:
      "Після видалення пов’язаних із ним контейнерів можемо видалити сам образ lesson-31-python-app:latest (ID 9f60bee09356) командою sudo docker rmi 9f60bee09356. Повторний виклик sudo docker images підтверджує, що образ зник із локального сховища[cite: 23].",
    command: "sudo docker rmi 9f60bee09356 && sudo docker images",
    image: img4,
    alt: "Видалення образу 9f60bee09356 командою docker rmi та перевірка списку образів",
  },
];

const Lesson32: React.FC = () => {
  return (
    <LessonContainer>
      <LessonTitle>
        Урок 32. Видалення контейнерів та образів (rm, rmi, prune)
      </LessonTitle>
      <LessonIntro>
        У цьому уроці ми розбираємо очищення робочого середовища Docker від
        непотрібних зупинених контейнерів та невикористовуваних образів, які з
        часом займають значний обсяг дискового простору.
      </LessonIntro>
      <LessonIntro>
        На практиці розглядаємо точкове видалення об’єктів за їхнім ID за
        допомогою команд <code>docker rm</code> та <code>docker rmi</code>, а
        також масове автоматичне очищення системи через{" "}
        <code>docker container prune</code> і <code>docker image prune</code>.
      </LessonIntro>

      <LessonStepsList steps={lessonSteps} />
    </LessonContainer>
  );
};

export default Lesson32;
