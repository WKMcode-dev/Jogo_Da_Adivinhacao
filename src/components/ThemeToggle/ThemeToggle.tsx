// src/components/ThemeToggle/ThemeToggle.tsx

import { useEffect, useState } from "react";

import "./ThemeToggle.css";

type Theme = "light" | "dark";

const THEME_STORAGE_KEY = "guessing-game-theme";

function getInitialTheme(): Theme {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  const prefersDarkTheme = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;

  return prefersDarkTheme ? "dark" : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const isDarkTheme = theme === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  function handleThemeToggle() {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light",
    );
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      data-theme={theme}
      onClick={handleThemeToggle}
      aria-label={
        isDarkTheme
          ? "Ativar tema claro"
          : "Ativar tema escuro"
      }
      aria-pressed={isDarkTheme}
      title={
        isDarkTheme
          ? "Ativar tema claro"
          : "Ativar tema escuro"
      }
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        ☀
      </span>

      <span
        className="theme-toggle__thumb"
        aria-hidden="true"
      />

      <span className="theme-toggle__icon" aria-hidden="true">
        ☾
      </span>
    </button>
  );
}