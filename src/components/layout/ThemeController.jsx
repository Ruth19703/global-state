
import { useEffect } from "react";
import { useSelector } from "react-redux";

import { selectTheme } from "../../features/preferences/preferencesSelectors";

export default function ThemeController() {
  const theme = useSelector(selectTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }, [theme]);

  return null;
}
