// ExpenseForm.jsx - Form component for adding new expenses
// This component provides a form with inputs for expense title and amount,
// validates the input, and calls the addExpense function when submitted

import React, { useState } from "react"; // Import React and useState hook for managing form state

function ExpenseForm({ addExpense }) {
  // State for the expense title input
  const [title, setTitle] = useState("");
  // State for the expense amount input
  const [amount, setAmount] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    if (!title || !amount) return; // Validate that both fields are filled

    // Create a new expense object with unique ID, title, amount, and current date
    addExpense({
      id: Date.now(), // Use timestamp as unique ID
      title,
      amount: parseFloat(amount), // Convert amount to number
      date: new Date().toLocaleDateString(), // Format current date
    });

    // Reset form fields after submission
    setTitle("");
    setAmount("");
  };

  // Render the form with input fields and submit button
  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Expense Title" // Placeholder text for title input
        value={title} // Controlled input value
        onChange={(e) => setTitle(e.target.value)} // Update title state on change
      />
      <input
        type="number"
        placeholder="Amount" // Placeholder text for amount input
        value={amount} // Controlled input value
        onChange={(e) => setAmount(e.target.value)} // Update amount state on change
      />
      <button type="submit">Add Expense</button> {/* Submit button */}
    </form>
  );
}

export default ExpenseForm; // Export the ExpenseForm component
