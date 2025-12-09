// storage.js - Utility functions for managing expense data in localStorage
// This module provides functions to save and retrieve expenses from the browser's localStorage

const STORAGE_KEY = "expenses"; // Key used to store expenses in localStorage

// Function to retrieve expenses from localStorage
export function getExpenses() {
  const data = localStorage.getItem(STORAGE_KEY); // Get stored data as string
  return data ? JSON.parse(data) : []; // Parse JSON or return empty array if no data
}

// Function to save expenses to localStorage
export function saveExpenses(expenses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses)); // Convert to JSON string and store
}
