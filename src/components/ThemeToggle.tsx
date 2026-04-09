/* ThemeToggle component — toggles between light and dark mode */
import { useState, useEffect } from "react";
/* Import sun and moon icons from Lucide */
import { Sun, Moon } from "lucide-react";

/* Main ThemeToggle functional component */
const ThemeToggle = () => {
  /* State to track whether dark mode is active */
  const [isDark, setIsDark] = useState(false);

  /* On mount, check if dark mode was previously saved in localStorage */
  useEffect(() => {
    /* Read the saved theme preference from localStorage */
    const saved = localStorage.getItem("elitecar-theme");
    /* If the saved value is "dark", enable dark mode */
    if (saved === "dark") {
      /* Set state to dark */
      setIsDark(true);
      /* Add the "dark" class to the HTML element */
      document.documentElement.classList.add("dark");
    }
  }, []);

  /* Function to toggle between dark and light mode */
  const toggleTheme = () => {
    /* Flip the isDark state */
    setIsDark((prev) => {
      /* Calculate the new value (opposite of current) */
      const newVal = !prev;
      /* If new value is dark, add "dark" class and save preference */
      if (newVal) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("elitecar-theme", "dark");
      } else {
        /* Otherwise remove "dark" class and save "light" */
        document.documentElement.classList.remove("dark");
        localStorage.setItem("elitecar-theme", "light");
      }
      /* Return the new state value */
      return newVal;
    });
  };

  /* Render a button that shows sun or moon icon based on current theme */
  return (
    <button
      /* Call toggleTheme when the button is clicked */
      onClick={toggleTheme}
      /* Accessible label for screen readers */
      aria-label="Toggle dark mode"
      /* Styling: rounded, padding, hover effect, transition */
      className="rounded-full p-2 text-foreground hover:bg-accent transition-colors duration-300"
    >
      {/* Show Moon icon in light mode, Sun icon in dark mode */}
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
};

/* Export the component for use in other files */
export default ThemeToggle;
