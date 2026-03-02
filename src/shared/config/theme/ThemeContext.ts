import { createContext } from "react";

export const Theme = {
  LIGHT: "pink-theme",
  DARK: "blue-theme",
  SYSTEM: "system-theme",
};

export type ThemeType = (typeof Theme)[keyof typeof Theme];

interface ThemeContextProps {
  theme?: ThemeType;
  setTheme?: (theme: ThemeType) => void;
}

export const LOCAL_STORAGE_THEME_KEY = "theme";
export const ThemeContext = createContext<ThemeContextProps>({});
