import React, { useState } from "react";
import BudgetItems from "./BudgetItems";

type BudgetItem = {
  id: number;
  description: string;
  amount: number;
  date: string;
};

type Props = {
  items: BudgetItem[];
  onAdd: (newItem: BudgetItem) => void;
  onDelete: (id: number) => void;
};

const BudgetTracker: React.FC<Props> = ({ items, onAdd, onDelete }) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState<"Income" | "Expense">("Expense");

  const handleAdd = () => {
    if (!description || !amount || !date) {
      alert("All fields are required.");
      return;
    }

    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert("Amount must be a positive number.");
      return;
    }

    const finalAmount = type === "Expense" ? -numAmount : numAmount;

    const newItem: BudgetItem = {
      id: Date.now(),
      description,
      amount: finalAmount,
      date,
    };

    onAdd(newItem);

    // Reset form
    setDescription("");
    setAmount("");
    setDate("");
    setType("Expense");
  };

  const balance = items.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div
      style={{ maxWidth: "2000px", marginTop: "100px", alignItems: "center" }}
    >
      <h2>Budget Tracker</h2>

      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value as "Income" | "Expense")}
        >
          <option value="Expense">Expense</option>
          <option value="Income">Income</option>
        </select>
        <button onClick={handleAdd}>Add</button>
      </div>

      <BudgetItems items={items} onDelete={onDelete} />

      <h3>Current Balance: {balance}</h3>
    </div>
  );
};

export default BudgetTracker;
