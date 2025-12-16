import React, { createContext, useContext, useMemo, useState } from "react";

const ThemeContext = createContext(null);

const THEME_MAP = {
  Ocean: {
    screenGradient: ["#0B486B", "#4B6BFF", "#06D6A0"],
    panelBg: "rgba(255,255,255,0.18)",
    cardBg: "rgba(255,255,255,0.75)",
    textOnBg: "#FFFFFF",
    textSoftOnBg: "rgba(255,255,255,0.85)",
  },
  Candy: {
    screenGradient: ["#FF4D6D", "#C56DE0", "#FFD166"],
    panelBg: "rgba(255,255,255,0.18)",
    cardBg: "rgba(255,255,255,0.78)",
    textOnBg: "#FFFFFF",
    textSoftOnBg: "rgba(255,255,255,0.85)",
  },
  Space: {
    screenGradient: ["#1B1B3A", "#4B6BFF", "#B892FF"],
    panelBg: "rgba(255,255,255,0.18)",
    cardBg: "rgba(255,255,255,0.75)",
    textOnBg: "#FFFFFF",
    textSoftOnBg: "rgba(255,255,255,0.85)",
  },
};

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState("Ocean");
  const theme = THEME_MAP[themeName] || THEME_MAP.Ocean;

  const themes = Object.keys(THEME_MAP);

  const value = useMemo(
    () => ({ themeName, setTheme: setThemeName, theme, themes }),
    [themeName, theme, themes]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
