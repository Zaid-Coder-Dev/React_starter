import { useDispatch, useSelector } from "react-redux";
import { addStudent } from "../../Redux/studentsSlice";
import {
  updateFormField,
  setFormErrors,
  resetForm,
} from "../../Redux/formSlice";
import "./StudentForm.css";

function StudentForm() {
  let dispatch = useDispatch();
  let form = useSelector((state) => state.form);
  let houses = ["Gryffondor", "Serpentard", "Serdaigle", "Poufsouffle"];

  let handleChange = (e) => {
    dispatch(updateFormField({ field: e.target.name, value: e.target.value }));
  };

  let handleSubmit = (e) => {
    e.preventDefault();

    if (form.name.trim() === "") {
      dispatch(setFormErrors({ name: "Le nom est obligatoire" }));
      return;
    }

    dispatch(
      addStudent({
        name: form.name.trim(),
        house: form.house,
        year: Number(form.year),
      })
    );

    dispatch(resetForm());
  };

  return (
    <form className="student_form" onSubmit={handleSubmit}>
      <h2 className="student_form_title">Ajouter un élève</h2>

      <label className="student_form_label">Nom complet</label>
      <input
        className="student_form_input"
        type="text"
        name="name"
        placeholder="Ex : Ginny Weasley"
        value={form.name}
        onChange={handleChange}
      />
      {form.errors.name && (
        <p className="student_form_error">{form.errors.name}</p>
      )}

      <label className="student_form_label">Maison</label>
      <select
        className="student_form_input"
        name="house"
        value={form.house}
        onChange={handleChange}
      >
        {houses.map((house) => (
          <option key={house} value={house}>
            {house}
          </option>
        ))}
      </select>

      <label className="student_form_label">Année d'étude (1 à 7)</label>
      <select
        className="student_form_input"
        name="year"
        value={form.year}
        onChange={handleChange}
      >
        {[1, 2, 3, 4, 5, 6, 7].map((year) => (
          <option key={year} value={year}>
            Année {year}
          </option>
        ))}
      </select>

      <button className="student_form_button" type="submit">
        Ajouter
      </button>
    </form>
  );
}

export default StudentForm;
