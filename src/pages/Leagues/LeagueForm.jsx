import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addLeague, updateLeague } from "../../redux/actions";

export default function LeagueForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const current = useSelector((state) =>
    state.leagues.leagues.find((l) => l.id === Number(id)),
  );
  const [form, setForm] = useState(
    current || {
      name: "",
      country: "",
      season: "",
      year: 2026,
      status: "active",
    },
  );

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const league = { ...form, year: Number(form.year) };
    dispatch(current ? updateLeague(league) : addLeague(league));
    navigate("/leagues");
  }

  return (
    <section className="form-page">
      <Link className="back-link" to="/leagues">
        ← Retour aux championnats
      </Link>
      <div className="form-heading">
        <h1>{current ? "Modifier" : "Ajouter"} un championnat</h1>
      </div>
      <form className="entity-form" onSubmit={handleSubmit}>
        <label>
          Nom du championnat
          <input name="name" value={form.name} onChange={change} required />
        </label>
        <label>
          Pays
          <input
            name="country"
            value={form.country}
            onChange={change}
            required
          />
        </label>
        <label>
          Saison
          <input name="season" value={form.season} onChange={change} required />
        </label>
        <label>
          Année
          <input
            name="year"
            type="number"
            value={form.year}
            onChange={change}
            required
          />
        </label>
        <label>
          Statut
          <select name="status" value={form.status} onChange={change}>
            <option value="active">active</option>
            <option value="suspendu">suspendu</option>
          </select>
        </label>
        <button className="primary-btn">Enregistrer</button>
      </form>
    </section>
  );
}
