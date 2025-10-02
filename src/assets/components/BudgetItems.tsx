import React from "react";

type BudgetItem = {
  id: number;
  description: string;
  amount: number;
  date: string;
};

type Props = {
  items: BudgetItem[];
  onDelete: (id: number) => void;
};

const BudgetItems: React.FC<Props> = ({ items, onDelete }) => {
  return (
    <table
      border={1}
      cellPadding={8}
      style={{ width: "100%", marginTop: "16px" }}
    >
      <thead>
        <tr>
          <th>Description</th>
          <th>Amount</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.description}</td>
            <td style={{ color: item.amount < 0 ? "red" : "green" }}>
              {item.amount}
            </td>
            <td>{item.date}</td>
            <td>
              <button
                onClick={() => onDelete(item.id)}
                style={{ color: "red" }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BudgetItems;
