// App.jsx - Main application component
// This component manages the overall state of the expense tracker app,
// including loading/saving expenses and rendering the main UI components

import React, { useState, useEffect } from "react"; // Import React hooks for state management
import Header from "./components/Header.jsx"; // Import Header component for the app title
import ExpenseForm from "./components/ExpenseForm.jsx"; // Import form for adding new expenses
import ExpenseList from "./components/ExpenseList.jsx"; // Import list component for displaying expenses
import { getExpenses, saveExpenses } from "./utils/storage.js"; // Import storage utility functions

function App() {
  // State to hold the list of expenses, initialized from localStorage
  const [expenses, setExpenses] = useState(getExpenses());

  // Effect to save expenses to localStorage whenever the expenses state changes
  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  // Function to add a new expense to the list
  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]); // Add new expense at the beginning of the list
  };

  // Function to delete an expense by its ID
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id)); // Filter out the expense with matching ID
  };

  // Render the main app structure with header, form, and expense list
  return (
    <div className="app">
      <Header /> {/* Display the app header */}
      <ExpenseForm addExpense={addExpense} /> {/* Form to add new expenses */}
      <ExpenseList expenses={expenses} deleteExpense={deleteExpense} /> {/* List of expenses with delete functionality */}
    </div>
  );
}

export default App; // Export the App component as the default export
