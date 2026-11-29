import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import * as A from "../../redux/actions";
import "./entityForm.css";

const config = {
  leagues: {
    title: "championnat",
    fields: [
      ["name", "Nom du championnat"],
      ["country", "Pays"],
      ["season", "Saison"],
      ["year", "Année"],
      ["status", "Statut"],
    ],
  },
  clubs: {
    title: "club",
    fields: [
      ["name", "Nom du club"],
      ["abbreviation", "Abréviation"],
      ["country", "Pays"],
      ["city", "Ville"],
      ["logo", "Logo / Emoji"],
      ["leagueId", "Championnat", "select", "leagues"],
    ],
  },
  players: {
    title: "joueur",
    fields: [
      ["name", "Nom complet"],
      ["age", "Âge"],
      ["position", "Poste"],
      ["number", "Numéro"],
      ["country", "Pays d’origine"],
      ["clubId", "Club", "select", "clubs"],
    ],
  },
  matchs: {
    title: "match",
    fields: [
      ["leagueId", "Championnat", "select", "leagues"],
      ["homeClubId", "Club à domicile", "select", "clubs"],
      ["awayClubId", "Club à l’extérieur", "select", "clubs"],
      ["date", "Date", "date"],
      ["status", "Statut"],
      ["homeScore", "Score domicile"],
      ["awayScore", "Score extérieur"],
      ["duration", "Durée en minutes"],
    ],
  },
};

export default function EntityForm({ type }) {
  const { id } = useParams();
  const edit = Boolean(id);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const data = useSelector((state) => state[type][type]);
  const leagues = useSelector((state) => state.leagues.leagues);
  const clubs = useSelector((state) => state.clubs.clubs);
  const current = data.find((item) => String(item.id) === String(id));
  const [form, setForm] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    if (current) setForm({ ...current });
  }, [id, current]);

  const info = config[type];
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function save(e) {
    e.preventDefault();
    if (type === "matchs" && form.homeClubId === form.awayClubId) {
      setError("Les deux clubs doivent être différents.");
      return;
    }
    const result = { ...form };
    [
      "id",
      "year",
      "age",
      "number",
      "leagueId",
      "clubId",
      "homeClubId",
      "awayClubId",
      "homeScore",
      "awayScore",
      "duration",
    ].forEach((key) => {
      if (result[key] !== undefined && result[key] !== "")
        result[key] = Number(result[key]);
    });
    if (type === "matchs" && !edit) {
      result.status = "À venir";
      result.homeScore = null;
      result.awayScore = null;
      result.duration = 0;
    }
    if (edit) {
      result.id = Number(id);
      dispatch(
        type === "leagues"
          ? A.updateLeague(result)
          : type === "clubs"
            ? A.updateClub(result)
            : type === "players"
              ? A.updatePlayer(result)
              : A.updateMatch(result),
      );
    } else {
      dispatch(
        type === "leagues"
          ? A.addLeague(result)
          : type === "clubs"
            ? A.addClub(result)
            : type === "players"
              ? A.addPlayer(result)
              : A.addMatch(result),
      );
    }
    navigate("/" + type);
  }

  if (edit && !current)
    return <div className="empty">Élément introuvable.</div>;

  return (
    <section className="form-page">
      <button className="back-link" onClick={() => navigate("/" + type)}>
        ← Retour
      </button>
      <div className="form-heading">
        <p>GESTION FIFA / {type.toUpperCase()}</p>
        <h1>
          {edit ? "Modifier" : "Ajouter"} un {info.title}
        </h1>
      </div>
      <form className="entity-form" onSubmit={save}>
        {info.fields
          .filter(
            (field) =>
              !(
                type === "matchs" &&
                !edit &&
                ["homeScore", "awayScore"].includes(field[0])
              ),
          )
          .map((field) => (
            <label key={field[0]}>
              {field[1]}
              {field[2] === "select" ? (
                <select
                  name={field[0]}
                  value={form[field[0]] || ""}
                  onChange={change}
                  required
                >
                  <option value="">Choisir...</option>
                  {(field[3] === "leagues" ? leagues : clubs).map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              ) : field[2] === "date" ? (
                <input
                  type="date"
                  name={field[0]}
                  value={form[field[0]] || ""}
                  onChange={change}
                  required
                />
              ) : (
                <input
                  name={field[0]}
                  type={
                    [
                      "year",
                      "age",
                      "number",
                      "homeScore",
                      "awayScore",
                      "duration",
                    ].includes(field[0])
                      ? "number"
                      : "text"
                  }
                  value={form[field[0]] ?? ""}
                  onChange={change}
                  required={field[0] !== "status"}
                />
              )}
            </label>
          ))}
        {type === "matchs" && edit && (
          <p className="hint">
            Pour un match terminé, renseignez les scores, la durée et le statut
            « Terminé ».
          </p>
        )}
        {error && <p className="form-error">{error}</p>}
        <button className="primary-btn">
          {edit ? "Enregistrer les modifications" : "Créer"}
        </button>
      </form>
    </section>
  );
}
