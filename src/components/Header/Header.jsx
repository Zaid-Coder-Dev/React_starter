import "./Header.css";

function Header(props) {
  return (
    <header className="header">
      <div>
        <h1 className="header_title">Hogwarts Academy</h1>
        <p className="header_subtitle">
          TP React v18 + Redux Toolkit — Gestion des élèves et des points des
          maisons
        </p>
      </div>

      <button className="header_theme" onClick={props.onToggleTheme}>
        {props.theme === "light" ? "🌙 Thème sombre" : "☀️ Thème clair"}
      </button>
    </header>
  );
}

export default Header;
