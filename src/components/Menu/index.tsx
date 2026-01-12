import { useEffect, useState } from "react";
import {
  HistoryIcon,
  HouseIcon,
  SettingsIcon,
  SunIcon,
  MoonIcon,
} from "lucide-react";
import { RouterLink } from "../RouterLink";

import styles from "./styles.module.css";

type AvailableThemes = "dark" | "light";

export function Menu() {
  const [theme, setTheme] = useState<AvailableThemes>(() => {
    const storageTheme =
      (localStorage.getItem("theme") as AvailableThemes) || "dark";

    return storageTheme;
  });

  function handleThemeChange() {
    setTheme((prev) => {
      const nextTheme = prev === "dark" ? "light" : "dark";
      return nextTheme;
    });
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <nav className={styles.menu}>
      <RouterLink aria-label="Página inicial" title="Página inicial" href="/">
        <HouseIcon />
      </RouterLink>
      <RouterLink
        aria-label="Histórico de tarefas"
        title="Histórico de tarefas"
        href="/history"
      >
        <HistoryIcon />
      </RouterLink>
      <RouterLink
        aria-label="Configurações do pomodoro"
        title="Configurações do pomodoro"
        href="/config"
      >
        <SettingsIcon />
      </RouterLink>
      <button
        aria-label="Alterar tema para claro"
        title="Alterar tema para claro"
        onClick={handleThemeChange}
      >
        {theme === "dark" ? <SunIcon /> : <MoonIcon />}
      </button>
    </nav>
  );
}
