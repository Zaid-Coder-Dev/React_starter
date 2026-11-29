import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addPlayer, updatePlayer } from "../../redux/actions";

export default function PlayerForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const current = useSelector((state) =>
    state.players.players.find((p) => p.id === Number(id)),
  );
  const clubs = useSelector((state) => state.clubs.clubs);
  const [form, setForm] = useState(
    current || {
      name: "",
      age: "",
      position: "Attaquant",
      number: "",
      country: "",
      photo: "👤",
      clubId: "",
    },
  );

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const player = {
      ...form,
      age: Number(form.age),
      number: Number(form.number),
      clubId: Number(form.clubId),
    };
    dispatch(current ? updatePlayer(player) : addPlayer(player));
    navigate("/players");
  }

  return (
    <section className="form-page">
      <Link className="back-link" to="/players">
        ← Retour aux joueurs
      </Link>
      <div className="form-heading">
        <h1>{current ? "Modifier" : "Ajouter"} un joueur</h1>
      </div>
      <form className="entity-form" onSubmit={handleSubmit}>
        <label>
          Nom complet
          <input name="name" value={form.name} onChange={change} required />
        </label>
        <label>
          Âge
          <input
            name="age"
            type="number"
            value={form.age}
            onChange={change}
            required
          />
        </label>
        <label>
          Poste
          <select name="position" value={form.position} onChange={change}>
            <option>Gardien</option>
            <option>Défenseur</option>
            <option>Milieu</option>
            <option>Attaquant</option>
          </select>
        </label>
        <label>
          Numéro
          <input
            name="number"
            type="number"
            value={form.number}
            onChange={change}
            required
          />
        </label>
        <label>
          Pays d’origine
          <input
            name="country"
            value={form.country}
            onChange={change}
            required
          />
        </label>
        <label>
          Photo (emoji ou /images/players/nom.jpg)
          <input name="photo" value={form.photo} onChange={change} required />
        </label>
        <label>
          Club
          <select name="clubId" value={form.clubId} onChange={change} required>
            <option value="">Choisir...</option>
            {clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <button className="primary-btn">Enregistrer</button>
      </form>
    </section>
  );
}
