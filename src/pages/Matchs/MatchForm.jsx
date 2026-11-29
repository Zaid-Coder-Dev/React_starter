import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addMatch, updateMatch } from "../../redux/actions";

export default function MatchForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const current = useSelector((state) =>
    state.matchs.matchs.find((m) => m.id === Number(id)),
  );
  const leagues = useSelector((state) => state.leagues.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const players = useSelector((state) => state.players.players);
  const [error, setError] = useState("");
  const [form, setForm] = useState(
    current || {
      leagueId: "",
      homeClubId: "",
      awayClubId: "",
      date: "",
      time: "20:00",
      status: "À venir",
      homeScore: 0,
      awayScore: 0,
      duration: 0,
      homeScorers: [],
      awayScorers: [],
    },
  );

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function toggleScorer(key, playerId) {
    setForm({
      ...form,
      [key]: form[key].includes(playerId)
        ? form[key].filter((x) => x !== playerId)
        : [...form[key], playerId],
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (Number(form.homeClubId) === Number(form.awayClubId)) {
      setError("Les deux clubs doivent être différents.");
      return;
    }
    const started = form.status !== "À venir";
    const match = {
      ...form,
      leagueId: Number(form.leagueId),
      homeClubId: Number(form.homeClubId),
      awayClubId: Number(form.awayClubId),
      homeScore: started ? Number(form.homeScore) : null,
      awayScore: started ? Number(form.awayScore) : null,
      duration: started ? Number(form.duration) : 0,
      homeScorers: started ? form.homeScorers : [],
      awayScorers: started ? form.awayScorers : [],
    };
    dispatch(current ? updateMatch(match) : addMatch(match));
    navigate("/matchs");
  }

  return (
    <section className="form-page">
      <Link className="back-link" to="/matchs">
        ← Retour aux matchs
      </Link>
      <div className="form-heading">
        <h1>{current ? "Modifier" : "Ajouter"} un match</h1>
      </div>
      <form className="entity-form" onSubmit={handleSubmit}>
        <label>
          Championnat
          <select
            name="leagueId"
            value={form.leagueId}
            onChange={(e) =>
              setForm({
                ...form,
                leagueId: e.target.value,
                homeClubId: "",
                awayClubId: "",
              })
            }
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
        <label>
          Date
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={change}
            required
          />
        </label>
        <label>
          Club à domicile
          <select
            name="homeClubId"
            value={form.homeClubId}
            onChange={change}
            required
          >
            <option value="">Choisir...</option>
            {clubs
              .filter((c) => c.leagueId === Number(form.leagueId))
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
          </select>
        </label>
        <label>
          Club à l’extérieur
          <select
            name="awayClubId"
            value={form.awayClubId}
            onChange={change}
            required
          >
            <option value="">Choisir...</option>
            {clubs
              .filter((c) => c.leagueId === Number(form.leagueId))
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
          </select>
        </label>
        <label>
          Heure
          <input
            name="time"
            type="time"
            value={form.time}
            onChange={change}
            required
          />
        </label>

        {current && (
          <>
            <label>
              Statut
              <select name="status" value={form.status} onChange={change}>
                <option>À venir</option>
                <option>En cours</option>
                <option>Terminé</option>
              </select>
            </label>
            <label>
              Score domicile
              <input
                name="homeScore"
                type="number"
                min="0"
                value={form.homeScore ?? 0}
                onChange={change}
              />
            </label>
            <label>
              Score extérieur
              <input
                name="awayScore"
                type="number"
                min="0"
                value={form.awayScore ?? 0}
                onChange={change}
              />
            </label>
            <label>
              Durée jouée (minutes)
              <input
                name="duration"
                type="number"
                min="0"
                value={form.duration}
                onChange={change}
              />
            </label>
            <div className="scorers">
              <b>Buteurs domicile :</b>
              {players
                .filter((p) => p.clubId === Number(form.homeClubId))
                .map((p) => (
                  <label key={p.id}>
                    <input
                      type="checkbox"
                      checked={form.homeScorers.includes(p.id)}
                      onChange={() => toggleScorer("homeScorers", p.id)}
                    />
                    {p.name}
                  </label>
                ))}
            </div>
            <div className="scorers">
              <b>Buteurs extérieur :</b>
              {players
                .filter((p) => p.clubId === Number(form.awayClubId))
                .map((p) => (
                  <label key={p.id}>
                    <input
                      type="checkbox"
                      checked={form.awayScorers.includes(p.id)}
                      onChange={() => toggleScorer("awayScorers", p.id)}
                    />
                    {p.name}
                  </label>
                ))}
            </div>
          </>
        )}

        {error && <p className="form-error">{error}</p>}
        <button className="primary-btn">Enregistrer</button>
      </form>
    </section>
  );
}
