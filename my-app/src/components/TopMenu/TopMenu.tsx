import React from "react";

import { StyledButton, Cnt } from "./styles";

interface MenuItem {
  id: number;
  text: string;
}

const topMenuItems: MenuItem[] = [
  { id: 0, text: "Section 1" },
  { id: 1, text: "Section 2" },
  { id: 2, text: "Section 3" },
  { id: 3, text: "Section 4" },
  { id: 4, text: "Section 5" },
  { id: 5, text: "Section 6" },
  { id: 6, text: "Section 7" },
  { id: 7, text: "Section 8" },
  { id: 8, text: "Section 9" },
  { id: 9, text: "Section 10" },
  { id: 10, text: "Section 11" },
  { id: 11, text: "Section 12" },
  { id: 12, text: "Section 13" },
  { id: 13, text: "Section 14" },
  { id: 14, text: "Section 15" },
  { id: 15, text: "Section 16" },
];

interface TopMenuProps {
  clickHandler: (id: number) => void;
  activeItem: number;
}

const TopMenu: React.FC<TopMenuProps> = ({ clickHandler, activeItem }) => {
  return (
    <Cnt>
      {topMenuItems.map((item) => (
        <StyledButton
          key={item.id}
          onClick={() => clickHandler(item.id)}
          $isActive={activeItem === item.id}
        >
          {item.text}
        </StyledButton>
      ))}
    </Cnt>
  );
};

export default TopMenu;
