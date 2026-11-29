import "./about.css";
export default function About() {
  return (
    <main className="about-page">
      <p className="eyebrow">À PROPOS DE FIFA MANAGER</p>
      <h1>
        Une passion.
        <br />
        <span>Un jeu. Une fédération.</span>
      </h1>
      <p>
        FIFA Manager est une application de gestion destinée à centraliser les
        informations des championnats, des clubs, des joueurs et des matchs
        d’une saison de football.
      </p>
      <p>
        La plateforme permet aux administrateurs de consulter les compétitions,
        organiser les équipes, gérer les effectifs et programmer les rencontres
        depuis une interface unique.
      </p>
      <div className="about-pillars">
        <div>
          <b>01</b>
          <h3>Compétitions</h3>
          <p>Suivre les championnats, les pays et les saisons.</p>
        </div>
        <div>
          <b>02</b>
          <h3>Équipes</h3>
          <p>Organiser les clubs et leurs effectifs.</p>
        </div>
        <div>
          <b>03</b>
          <h3>Rencontres</h3>
          <p>Programmer les matchs et enregistrer les résultats.</p>
        </div>
      </div>
    </main>
  );
}
