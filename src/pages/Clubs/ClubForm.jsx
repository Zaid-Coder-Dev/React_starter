import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addClub, updateClub } from "../../redux/actions";

export default function ClubForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const current = useSelector((state) =>
    state.clubs.clubs.find((c) => c.id === Number(id)),
  );
  const leagues = useSelector((state) => state.leagues.leagues);
  const [form, setForm] = useState(
    current || {
      name: "",
      abbreviation: "",
      country: "",
      city: "",
      logo: "⚽",
      leagueId: "",
    },
  );

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const club = { ...form, leagueId: Number(form.leagueId) };
    dispatch(current ? updateClub(club) : addClub(club));
    navigate("/clubs");
  }

  return (
    <section className="form-page">
      <Link className="back-link" to="/clubs">
        ← Retour aux clubs
      </Link>
      <div className="form-heading">
        <h1>{current ? "Modifier" : "Ajouter"} un club</h1>
      </div>
      <form className="entity-form" onSubmit={handleSubmit}>
        <label>
          Nom du club
          <input name="name" value={form.name} onChange={change} required />
        </label>
        <label>
          Abréviation
          <input
            name="abbreviation"
            value={form.abbreviation}
            onChange={change}
            required
          />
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
          Ville
          <input name="city" value={form.city} onChange={change} required />
        </label>
        <label>
          Logo (emoji ou /images/clubs/nom.png)
          <input name="logo" value={form.logo} onChange={change} required />
        </label>
        <label>
          Championnat
          <select
            name="leagueId"
            value={form.leagueId}
            onChange={change}
            required
          >
            <option value="">Choisir...</option>
            {leagues.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <button className="primary-btn">Enregistrer</button>
      </form>
    </section>
  );
}
