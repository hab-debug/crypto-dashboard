// src/context/ThemeContext.js
import React, { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");

  // Apply saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.className = savedTheme; // Apply to body
    } else {
      document.body.className = theme; // Default theme
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.body.className = newTheme; // Update body class
    localStorage.setItem("theme", newTheme); // Persist
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children} {/* No wrapper div needed */}
    </ThemeContext.Provider>
  );
};