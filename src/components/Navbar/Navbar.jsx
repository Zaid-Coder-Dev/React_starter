import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../redux/actions";
import "./Navbar.css";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-ball">●</span> FIFA<span>MANAGER</span>
      </NavLink>
      <nav>
        <NavLink to="/about">À propos</NavLink>
        <NavLink to="/leagues">Championnats</NavLink>
        <NavLink to="/clubs">Clubs</NavLink>
        <NavLink to="/matchs">Matchs</NavLink>
        <NavLink to="/players">Joueurs</NavLink>
      </nav>
      <div className="nav-user">
        <span>{user?.prenom}</span>
        <button
          onClick={() => {
            dispatch(logoutUser());
            navigate("/login");
          }}
        >
          Déconnexion ↗
        </button>
      </div>
    </header>
  );
}
