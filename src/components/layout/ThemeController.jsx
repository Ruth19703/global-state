
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { selectTheme } from "../../features/preferences/preferencesSelectors";

export default function ThemeController() {
  const theme = useSelector(selectTheme);

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  }, [theme]);

  return null;
}
