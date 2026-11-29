import { useState } from "react";

import "./App.css";
import TopMenu from "./components/TopMenu/TopMenu";
import MainContent from "./components/MainContent/MainContent";
import { MainPageCnt, Header } from "./styles";

function App() {
  const [menuItem, setMenuItem] = useState(0);

  return (
    <MainPageCnt>
      <Header>
        <h2>Звіт з предмету</h2>
        <h2> "Інфраструктура програмного забезпечення Web застосувань"</h2>
        <h2>Курс "Docker & Kubernetes: The practical Guide"</h2>
        <h2>Студентки ЗПІ-зп41 Павлюк Руслана</h2>
      </Header>
      <TopMenu clickHandler={setMenuItem} activeItem={menuItem} />

      {/* <div> */}
      <MainContent activeTab={menuItem} />
      {/* </div> */}
    </MainPageCnt>
  );
}

export default App;
