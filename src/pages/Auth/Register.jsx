import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, loginUser } from "../../redux/actions";
import "./Auth.css";

export default function Register() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    username: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const users = useSelector((state) => state.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    if (users.some((u) => u.username === form.username)) {
      setError("Ce nom utilisateur existe déjà.");
      return;
    }
    const { confirm, ...user } = form;
    dispatch(registerUser(user));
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
          BUILD YOUR TEAM.
          <br />
          OWN THE GAME.
        </p>
        <div className="pitch-lines"></div>
      </div>
      <div className="auth-panel">
        <p className="eyebrow">REJOINDRE LA FÉDÉRATION</p>
        <h1>Inscription</h1>
        <p className="auth-sub">Créez votre compte administrateur.</p>
        <form onSubmit={handleSubmit} className="register-form">
          <label>
            Nom
            <input name="nom" value={form.nom} onChange={change} required />
          </label>
          <label>
            Prénom
            <input
              name="prenom"
              value={form.prenom}
              onChange={change}
              required
            />
          </label>
          <label>
            Nom utilisateur
            <input
              name="username"
              value={form.username}
              onChange={change}
              required
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={change}
              required
            />
          </label>
          <label>
            Mot de passe
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={change}
              required
            />
          </label>
          <label>
            Confirmation mot de passe
            <input
              name="confirm"
              type="password"
              value={form.confirm}
              onChange={change}
              required
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button className="primary-btn">S’inscrire</button>
        </form>
        <p className="auth-switch">
          Déjà inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </main>
  );
}
