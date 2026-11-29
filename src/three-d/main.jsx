import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import './styles.css';
import App3D from './App3D.jsx';
import { LanguageProvider } from '../context/LanguageContext.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';
import { applyTheme, getSavedTheme } from '../lib/theme.js';

// mesmo tema salvo do site principal, aplicado antes do primeiro desenho
applyTheme(getSavedTheme());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <ThemeProvider>
        <App3D />
      </ThemeProvider>
    </LanguageProvider>
  </StrictMode>,
);
