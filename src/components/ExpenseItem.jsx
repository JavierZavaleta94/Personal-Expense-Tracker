// ExpenseItem.jsx - Component for displaying a single expense item
// This component renders the details of an individual expense including title, amount, date, and a delete button

import React from "react"; // Import React library

function ExpenseItem({ expense, deleteExpense }) {
  // Render a list item containing expense details and delete button
  return (
    <li className="expense-item">
      <div>
        <span className="expense-title">{expense.title}</span> {/* Display expense title */}
        <span className="expense-amount">${expense.amount.toFixed(2)}</span> {/* Display formatted amount */}
      </div>
      <div className="expense-date">{expense.date}</div> {/* Display expense date */}
      <button className="delete-btn" onClick={() => deleteExpense(expense.id)}>Delete</button> {/* Delete button */}
    </li>
  );
}

export default ExpenseItem; // Export the ExpenseItem component
