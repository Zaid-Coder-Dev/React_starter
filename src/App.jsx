import { useState } from "react";
import Header from "./components/Header/Header";
import StudentForm from "./components/StudentForm/StudentForm";
import HouseFilter from "./components/HouseFilter/HouseFilter";
import StudentList from "./components/StudentList/StudentList";
import HogwartsStatistics from "./components/HogwartsStatistics/HogwartsStatistics";
import "./App.css";

function App() {
  let [theme, setTheme] = useState("light");

  let toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="app" data-theme={theme}>
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <div className="app_layout">
        <aside className="app_left">
          <StudentForm />
        </aside>

        <main className="app_middle">
          <HouseFilter />
          <StudentList />
        </main>

        <aside className="app_right">
          <HogwartsStatistics />
        </aside>
      </div>
    </div>
  );
}

export default App;
