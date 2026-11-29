import { createContext, useContext, useState, useCallback } from 'react';
import { applyTheme, getSavedTheme, saveTheme, THEMES } from '../lib/theme';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(getSavedTheme);

  const setTheme = useCallback((name) => {
    if (!THEMES[name]) return false;
    applyTheme(name);
    saveTheme(name);
    setThemeState(name);
    return true;
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
};
