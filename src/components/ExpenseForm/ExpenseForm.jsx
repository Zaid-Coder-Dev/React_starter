import "./ExpenseForm.css";
import { useState } from "react";
import { useDispatch } from "react-redux";
import {AjouterDepense} from '../../Redux/depenseSlice'

function ExpenseForm() {
  const dispatch=useDispatch();
  const [titre,setTitre]=useState('');
  const [depense,setDepense]=useState(0);
  function handleForm(e) {
    e.preventDefault();

    if (titre.trim() === "" || depense === "") {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    if (Number(depense) <= 0 || isNaN(Number(depense))) {
      alert("Le montant doit être un nombre positif !");
      return;
    }

    const nouvelleDepense = {
      id: Date.now(),
      titre: titre,
      depense: Number(depense)
    };

    dispatch(AjouterDepense(nouvelleDepense));

    setTitre("");
    setDepense(0);
  }
  return (
    <form className="depense-form" onSubmit={handleForm}>
      <input
        className="depense-input"
        type="text"
        placeholder="Titre de dépense"
        value={titre}
        onChange={(e)=>setTitre(e.target.value)}
      />
      <input
        className="depense-input"
        type="number"
        placeholder="Montant"
        value={depense}
        onChange={(e)=>setDepense(e.target.value)}
      />
      <button className="depense-button">Ajouter dépense</button>
    </form>
  );
}

export default ExpenseForm;
