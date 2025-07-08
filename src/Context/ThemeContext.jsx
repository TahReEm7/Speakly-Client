import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const ThemeToggle = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("theme-light", "theme-dark");
    root.classList.add(`theme-${theme}`);
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button
      onClick={toggleTheme}
      className={`relative w-14 h-8 rounded-full transition-all duration-300 border-2 border-primary/30 bg-base-200 shadow-inner flex items-center ${
        theme === "dark" ? "justify-end" : "justify-start"
      } px-1`}
    >
      <div className="absolute left-1 text-yellow-400 text-xs pointer-events-none">
        <FaSun />
      </div>
      <div className="absolute right-1 text-indigo-400 text-xs pointer-events-none">
        <FaMoon />
      </div>
      <div className="w-6 h-6 bg-primary rounded-full shadow-md z-10 flex items-center justify-center text-white text-sm transition-all duration-300" />
    </button>
  );
};

export default ThemeToggle;
