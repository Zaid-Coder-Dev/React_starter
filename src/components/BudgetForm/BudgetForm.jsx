import "./BudgetForm.css";
import { useState } from "react";
import { useDispatch } from "react-redux";
import {AjouterBudget} from '../../Redux/budgetSlice'

function BudgetForm() {
  const dispatch=useDispatch();
  const [budget,setBudget]=useState(0);

    function handleFormBudget(e) {
    e.preventDefault();

    if (budget.trim() === "") {
      alert("Veuillez saisir votre budget !");
      return;
    }

    if (Number(budget) <= 0 || isNaN(Number(budget))) {
      alert("Le budget doit être un nombre positif !");
      return;
    }

    dispatch(AjouterBudget(Number(budget)));

    setBudget("");
  }

  return (
    <form className="budget-form" onSubmit={handleFormBudget}>
      <input
        className="budget-input"
        type="number"
        placeholder="Donner votre budget"
        value={budget}
        onChange={(e)=>setBudget(e.target.value)}
      />
      <button className="budget-button">Ajouter Budget</button>
    </form>
  );
}

export default BudgetForm;
