// main.jsx - Entry point of the React application
// This file sets up the React app by rendering the main App component into the DOM

import React from "react"; // Import React library for building UI components
import ReactDOM from "react-dom/client"; // Import ReactDOM for rendering React components to the DOM
import App from "./App.jsx"; // Import the main App component
import "./index.css"; // Import global CSS styles
import "./app.scss"; // Import SCSS styles for the app

// Create a root element and render the App component wrapped in StrictMode for development checks
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
