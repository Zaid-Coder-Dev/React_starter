import "./StudentForm.css";

function StudentForm() {
  return (
    <form className="student-form">
      <h2 className="student-form-title">Ajouter un élève</h2>

      <label className="student-form-label">Nom complet</label>
      <input
        className="student-form-input"
        type="text"
        placeholder="Ex : Ginny Weasley"
      />

      <label className="student-form-label">Maison</label>
      <select className="student-form-input">
        <option>Gryffondor</option>
        <option>Serpentard</option>
        <option>Serdaigle</option>
        <option>Poufsouffle</option>
      </select>

      <label className="student-form-label">Année d'étude (1 à 7)</label>
      <select className="student-form-input">
        <option>Année 1</option>
        <option>Année 2</option>
        <option>Année 3</option>
        <option>Année 4</option>
        <option>Année 5</option>
        <option>Année 6</option>
        <option>Année 7</option>
      </select>

      <button className="student-form-button" type="button">
        Ajouter
      </button>
    </form>
  );
}

export default StudentForm;
