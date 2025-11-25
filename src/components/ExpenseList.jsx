import React from "react";
import ExpenseItem from "./ExpenseItem.jsx";

function ExpenseList({ expenses, deleteExpense }) {
  if (!expenses.length) return <p className="empty">No expenses yet.</p>;

  return (
    <ul className="expense-list">
      {expenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} deleteExpense={deleteExpense} />
      ))}
    </ul>
  );
}

export default ExpenseList;
