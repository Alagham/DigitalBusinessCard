import React, { useState } from "react";
import BusinessCard from "./BusinessCard";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "○ Light Mode" : "● Dark Mode"}
      </button>
      <BusinessCard />
    </div>
  );
}
