import "./ExpenseTable.css";
import { useSelector,useDispatch } from "react-redux";
import { SupprimerDepense } from '../../Redux/depenseSlice'
 
function ExpenseTable() {
  const dispatch=useDispatch();
  const depenses = useSelector(state => state.depenses.liste);
  


  return (
    <div className="depense-table-box">
      <table className="depense-table">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Montant</th>
            <th>Supprimer</th>
          </tr>
        </thead>
        <tbody>
          {depenses.map((depense) => (
            <tr key={depense.id}>
              <td>{depense.title}</td>
              <td>{depense.amount} DH</td>
              <td>
                <button className="depense-delete" onClick={() => dispatch(SupprimerDepense(depense.id))}>✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseTable;
