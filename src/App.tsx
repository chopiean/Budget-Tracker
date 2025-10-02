import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import BudgetTracker from "./assets/components/BudgetTracker";
import Statistics from "./assets/components/Statistics";
import Home from "./assets/components/Home";

import "./App.css";

type BudgetItem = {
  id: number;
  description: string;
  amount: number;
  date: string;
};

const App: React.FC = () => {
  const [items, setItems] = useState<BudgetItem[]>([]);

  const handleAdd = (newItem: BudgetItem) => {
    setItems([...items, newItem]);
  };

  const handleDelete = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <Router>
      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <h2>Budget Tracker</h2>
        </header>

        {/* Navigation */}
        <nav className="app-nav">
          <NavLink to="/" end>
            HOME
          </NavLink>
          <NavLink to="/budget">BUDGET</NavLink>
          <NavLink to="/statistics">STATISTICS</NavLink>
        </nav>

        {/* Content */}
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/budget"
              element={
                <BudgetTracker
                  items={items}
                  onAdd={handleAdd}
                  onDelete={handleDelete}
                />
              }
            />
            <Route path="/statistics" element={<Statistics items={items} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
