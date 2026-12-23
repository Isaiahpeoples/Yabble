import { create } from "zustand";
import { THEMES } from "../constants";

const storedTheme = localStorage.getItem("chat-theme");
const defaultTheme = THEMES.includes(storedTheme) ? storedTheme : "sunset";

export const useThemeStore = create((set) => ({
  theme: defaultTheme,
  setTheme: (theme) => {
    localStorage.setItem("chat-theme", theme);
    set({ theme });
  },
}));
