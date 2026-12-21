import ExpenseForm from "./components/ExpenseForm";
import { useState } from "react";
import ExpenseList from "./components/ExpenseList";
import ExpenseFilter from "./components/ExpenseFilter";
import type { Expense } from "./types/Expense";

function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 1, description: "aa", amount: 10, category: "Groceries" },
    { id: 2, description: "bb", amount: 10, category: "Utilities" },
    { id: 3, description: "cc", amount: 10, category: "Entertainment" },
  ]);

  const [selectedCategory, setSelectedCategory] = useState("");

  const visibleExpenses = selectedCategory
    ? expenses.filter((e) => e.category === selectedCategory)
    : expenses;

  const onSubmit = (expense: Omit<Expense, "id">) => {
    setExpenses([...expenses, { ...expense, id: expenses.length + 1 }]);
  };

  const onDelete = (id: number) => {
    setExpenses(expenses.filter((e) => e.id != id));
  };

  return (
    <>
      <div className="mb-5">
        <ExpenseForm onSubmit={onSubmit} />
      </div>
      <div className="mb-3">
        <ExpenseFilter
          onSelectCategory={(category) => setSelectedCategory(category)}
        />
      </div>
      <ExpenseList expenses={visibleExpenses} onDelete={onDelete} />
    </>
  );
}

export default ExpenseTracker;
