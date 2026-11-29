import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../redux/actions";
import "./Auth.css";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const users = useSelector((state) => state.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const user = users.find(
      (u) => u.username === form.username && u.password === form.password,
    );
    if (!user) {
      setError("login ou mot de passe n’est pas valide");
      return;
    }
    dispatch(loginUser(user));
    navigate("/");
  }

  return (
    <main className="auth-page">
      <div className="auth-visual">
        <div className="auth-mark">
          FIFA<span>MANAGER</span>
        </div>
        <p>
          THE BEAUTIFUL GAME
          <br />
          STARTS HERE.
        </p>
        <div className="pitch-lines"></div>
      </div>
      <div className="auth-panel">
        <p className="eyebrow">ESPACE ADMINISTRATEUR</p>
        <h1>Connexion</h1>
        <p className="auth-sub">Connectez-vous pour gérer votre fédération.</p>
        <form onSubmit={handleSubmit}>
          <label>
            Nom utilisateur
            <input
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
            />
          </label>
          <label>
            Mot de passe
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button className="primary-btn">Se connecter</button>
        </form>
        <p className="auth-switch">
          Si vous n’êtes pas inscrit,{" "}
          <Link to="/register">inscrivez-vous maintenant !!!</Link>
        </p>
      </div>
    </main>
  );
}
