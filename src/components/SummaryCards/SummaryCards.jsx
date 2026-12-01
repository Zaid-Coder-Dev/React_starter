import "./SummaryCards.css";
import { useSelector } from "react-redux";
function SummaryCards() {
  

  const budget = useSelector(state => state.budgets.montant);
  const depenses = useSelector(state => state.depenses.liste);
    const totalDepenses = depenses.reduce(
    (total, depense) => total + depense.depense,0);
  const ecart = budget - depenses;

  return (
    <section className="summary-cards">
      <div className="summary-card summary-budget">
        <span className="summary-label">💰 Budget</span>
        <span className="summary-value">{budget} DH</span>
      </div>

      <div className="summary-card summary-depenses">
        <span className="summary-label">💸 Dépenses</span>
        <span className="summary-value">{totalDepenses} DH</span>
      </div>

      <div
        className={
          ecart >= 0
            ? "summary-card summary-ecart-positif"
            : "summary-card summary-ecart-negatif"
        }
      >
        <span className="summary-label">⚖️ Écart</span>
        <span className="summary-value">{ecart} DH</span>
      </div>
    </section>
  );
}

export default SummaryCards;
