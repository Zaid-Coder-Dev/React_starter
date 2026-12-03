import "./Header.css";

function Header({ theme, onToggleTheme }) {
  return (
    <header className="header">
      <div>
        <h1 className="header-title">Hogwarts Academy</h1>
        <p className="header-subtitle">
          TP React v18 + Redux Toolkit — Gestion des élèves et des points des
          maisons
        </p>
      </div>

      <button className="header-theme" onClick={onToggleTheme}>
        {theme === "light" ? "🌙 Thème sombre" : "☀️ Thème clair"}
      </button>
    </header>
  );
}

export default Header;
