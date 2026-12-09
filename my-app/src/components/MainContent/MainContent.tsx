import React, { useState, useEffect } from "react";
import { StyledButton, VerticalCnt, HorizontalCnt } from "./styles";
import Lesson6 from "./Lessons/Lesson6";
import Lesson13 from "./Lessons/Lesson13";
import Lesson19 from "./Lessons/Lesson19";
import Lesson21 from "./Lessons/Lesson21";
import Lesson22 from "./Lessons/Lesson22";
import Lesson30 from "./Lessons/Lesson30";
import Lesson31 from "./Lessons/Lesson31";
import Lesson32 from "./Lessons/Lesson32";
import Lesson33 from "./Lessons/Lesson33";
import Lesson36 from "./Lessons/Lesson36";
import Lesson36A from "./Lessons/Lesson36A";
import Lesson42 from "./Lessons/Lesson42";
import Lesson47 from "./Lessons/Lesson47";
import Lesson51 from "./Lessons/Lesson51";
import Lesson56 from "./Lessons/Lesson56";
import Lesson58 from "./Lessons/Lesson58";
import Lesson66 from "./Lessons/Lesson66";
import Lesson73 from "./Lessons/Lesson73";
import Lesson79 from "./Lessons/Lesson79";
import Lesson84 from "./Lessons/Lesson84";
import Lesson86 from "./Lessons/Lesson86";
import Lesson91 from "./Lessons/Lesson91";
import Lesson97 from "./Lessons/Lesson97";
import Lesson102 from "./Lessons/Lesson102";
import Lesson105 from "./Lessons/Lesson105";
import Lesson111 from "./Lessons/Lesson111";
import Lesson116 from "./Lessons/Lesson116";

interface MenuItem {
  id: number;
  text: string;
}

const sideMenu: MenuItem[][] = [
  [
    { id: 0, text: "Урок 6" },
    { id: 1, text: "Урок 13" },
  ],
  [
    { id: 0, text: "Урок 19" },
    { id: 1, text: "Урок 20-21" },
    { id: 2, text: "Урок 22" },
    { id: 3, text: "Урок 30" },
    { id: 4, text: "Урок 31" },
    { id: 5, text: "Урок 32" },
    { id: 6, text: "Урок 33" },
    { id: 7, text: "Урок 33-36" },
    { id: 8, text: "Урок 36 - Assigment" },
  ],
  [
    { id: 0, text: "Урок 42-46" },
    { id: 1, text: "Урок 47-51" },
    { id: 2, text: "Урок 52-55 " },
    { id: 3, text: "Урок 56-57 " },
    { id: 4, text: "Урок 58-65" },
  ],
  [
    { id: 0, text: "Урок 66-72" },
    { id: 1, text: "Урок 73-78" },
  ],
  [
    { id: 0, text: "Урок 79-83" },
    { id: 1, text: "Урок 84-85" },
    { id: 2, text: "Урок 86-90" },
  ],
  [
    { id: 0, text: "Урок 91-96" },
    { id: 1, text: "Урок 97-101" },
  ],
  [
    { id: 0, text: "Урок 102-104" },
    { id: 1, text: "Урок 105-110" },
  ],
  [
    { id: 0, text: "Урок 111-115" },
    { id: 1, text: "Урок 116-123" },
  ],
];

const contentItem: Record<number, Record<number, React.ComponentType>> = {
  0: {
    0: Lesson6,
    1: Lesson13,
  },
  1: {
    0: Lesson19,
    1: Lesson21,
    2: Lesson22,
    3: Lesson30,
    4: Lesson31,
    5: Lesson32,
    6: Lesson33,
    7: Lesson36,
    8: Lesson36A,
  },
  2: {
    0: Lesson42,
    1: Lesson47,
    2: Lesson51,
    3: Lesson56,
    4: Lesson58,
  },
  3: {
    0: Lesson66,
    1: Lesson73,
  },
  4: {
    0: Lesson79,
    1: Lesson84,
    2: Lesson86,
  },
  5: {
    0: Lesson91,
    1: Lesson97,
  },
  6: {
    0: Lesson102,
    1: Lesson105,
  },
  7: {
    0: Lesson111,
    1: Lesson116,
  },
};

interface MainContentProps {
  activeTab: number;
}

const MainContent: React.FC<MainContentProps> = ({ activeTab }) => {
  const [menuItem, setMenuItem] = useState(0);

  // Reset menuItem to 0 whenever the parent activeTab changes
  useEffect(() => {
    setMenuItem(0);
  }, [activeTab]);

  // Get the sub-menu items for the currently active tab safely
  const currentSubMenu = sideMenu[activeTab] || [];

  // Lookup content using both activeTab and menuItem
  const CurrentContent = contentItem[activeTab]?.[menuItem];

  return (
    <HorizontalCnt>
      <VerticalCnt>
        {currentSubMenu.map((item) => (
          <StyledButton
            key={item.id}
            onClick={() => setMenuItem(item.id)}
            $isActive={menuItem === item.id}
          >
            {item.text}
          </StyledButton>
        ))}
      </VerticalCnt>
      <div style={{ flex: 1, minWidth: 0, flexGrow: 1 }}>
        {CurrentContent ? <CurrentContent /> : <p>Content not found</p>}
      </div>
    </HorizontalCnt>
  );
};

export default MainContent;
