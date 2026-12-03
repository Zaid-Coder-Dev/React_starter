import { useDispatch, useSelector } from "react-redux";
import { addStudent } from "../../Redux/studentsSlice";
import {
  updateFormField,
  setFormErrors,
  resetForm,
} from "../../Redux/formSlice";
import { houses } from "../../houses";
import "./StudentForm.css";

function StudentForm() {
  const dispatch = useDispatch();
  const form = useSelector((state) => state.form);

  const handleChange = (e) => {
    dispatch(updateFormField({ field: e.target.name, value: e.target.value }));
  };

  const handleSubmit = (e) => {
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
    <form className="student-form" onSubmit={handleSubmit}>
      <h2 className="student-form-title">Ajouter un élève</h2>

      <label className="student-form-label">Nom complet</label>
      <input
        className="student-form-input"
        type="text"
        name="name"
        placeholder="Ex : Ginny Weasley"
        value={form.name}
        onChange={handleChange}
      />
      {form.errors.name && (
        <p className="student-form-error">{form.errors.name}</p>
      )}

      <label className="student-form-label">Maison</label>
      <select
        className="student-form-input"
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

      <label className="student-form-label">Année d'étude (1 à 7)</label>
      <select
        className="student-form-input"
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

      <button className="student-form-button" type="submit">
        Ajouter
      </button>
    </form>
  );
}

export default StudentForm;
