import Header from "./components/Header/Header";
import SummaryCards from "./components/SummaryCards/SummaryCards";
import BudgetForm from "./components/BudgetForm/BudgetForm";
import ExpenseForm from "./components/ExpenseForm/ExpenseForm";
import ExpenseTable from "./components/ExpenseForm/ExpenseForm";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <SummaryCards />

      <div className="app-content">
        <aside className="app-forms">
          <BudgetForm />
          <ExpenseForm />
        </aside>

        <main className="app-table">
          <ExpenseTable />
        </main>
      </div>
    </div>
  );
}

export default App;
