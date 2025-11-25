import React from "react";

function ExpenseItem({ expense, deleteExpense }) {
  return (
    <li className="expense-item">
      <div>
        <span className="expense-title">{expense.title}</span>
        <span className="expense-amount">${expense.amount.toFixed(2)}</span>
      </div>
      <div className="expense-date">{expense.date}</div>
      <button className="delete-btn" onClick={() => deleteExpense(expense.id)}>Delete</button>
    </li>
  );
}

export default ExpenseItem;
