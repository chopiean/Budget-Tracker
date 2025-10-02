import React from "react";

type BudgetItem = {
  id: number;
  description: string;
  amount: number;
  date: string;
};

type Props = {
  items: BudgetItem[];
};

const Statistics: React.FC<Props> = ({ items }) => {
  const incomes = items.filter((i) => i.amount > 0);
  const expenses = items.filter((i) => i.amount < 0);

  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpense = expenses.reduce((sum, i) => sum + Math.abs(i.amount), 0);
  const saldo = totalIncome - totalExpense;

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Statistics</h2>
      <p>
        <strong>Total incomes: </strong> {totalIncome.toFixed(2)} €
      </p>
      <p>
        <strong>Total expenses: </strong> {totalExpense.toFixed(2)} €
      </p>
      <p>
        <strong>Saldo: </strong> {saldo.toFixed(2)} €
      </p>
    </div>
  );
};
export default Statistics;
