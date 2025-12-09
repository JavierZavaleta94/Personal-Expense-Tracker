// ExpenseList.jsx - Component for displaying a list of expenses
// This component renders a list of ExpenseItem components or a message if no expenses exist

import React from "react"; // Import React library
import ExpenseItem from "./ExpenseItem.jsx"; // Import ExpenseItem component for individual expenses

function ExpenseList({ expenses, deleteExpense }) {
  // If there are no expenses, display a message
  if (!expenses.length) return <p className="empty">No expenses yet.</p>;

  // Render an unordered list of expense items
  return (
    <ul className="expense-list">
      {expenses.map((expense) => (
        // Map each expense to an ExpenseItem component, using expense.id as key
        <ExpenseItem key={expense.id} expense={expense} deleteExpense={deleteExpense} />
      ))}
    </ul>
  );
}

export default ExpenseList; // Export the ExpenseList component
