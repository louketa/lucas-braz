// Motor de temas do portfólio, inspirado no `theme set` do regolith:
// cada tema define 3 cores-base e o resto da paleta é derivado delas.
// As escalas viram variáveis CSS (`--primary-500: r g b`) lidas pelo Tailwind.

export const THEMES = {
  matrix: { label: 'matrix', primary: '#22c55e', accent: '#14b8a6', bg: '#04100d' },
  'matrix-amber': { label: 'matrix-amber', primary: '#f59e0b', accent: '#fb923c', bg: '#100a03' },
  dracula: { label: 'dracula', primary: '#bd93f9', accent: '#ff79c6', bg: '#0e0f17' },
  nord: { label: 'nord', primary: '#88c0d0', accent: '#81a1c1', bg: '#0b0f15' },
  'catppuccin-mocha': { label: 'catppuccin-mocha', primary: '#cba6f7', accent: '#89b4fa', bg: '#0c0c15' },
  'gruvbox-dark': { label: 'gruvbox-dark', primary: '#fabd2f', accent: '#b8bb26', bg: '#120f0a' },
  'mono-magenta': { label: 'mono-magenta', primary: '#ff00dd', accent: '#ff7de9', bg: '#0d020b' },
};

export const DEFAULT_THEME = 'matrix-amber';
const STORAGE_KEY = 'lb-theme';
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

const rgbToHsl = ([r, g, b]) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s * 100, l * 100];
};

const hslToRgb = ([h, s, l]) => {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)].map((v) => Math.round(v * 255));
};

const asChannels = (rgb) => rgb.join(' ');

// Escala 50..900 com o 500 = cor-base: clareia até ~96% e escurece até ~16%.
const colorScale = (hex) => {
  const [h, s, l] = rgbToHsl(hexToRgb(hex));
  const out = {};
  STEPS.forEach((step) => {
    let L;
    if (step === 500) L = l;
    else if (step < 500) L = l + ((96 - l) * (500 - step)) / 450;
    else L = l - ((l - 16) * (step - 500)) / 400;
    out[step] = asChannels(hslToRgb([h, clamp(s, 35, 100), clamp(L, 4, 97)]));
  });
  return out;
};

// Escala do fundo: 500 = bg; 50..400 clareiam, 600..900 afundam.
const FACTORS = { 50: 2.6, 100: 2.1, 200: 1.7, 300: 1.35, 400: 1.15, 500: 1, 600: 0.75, 700: 0.5, 800: 0.3, 900: 0.12 };
const bgScale = (hex) => {
  const [h, s, l] = rgbToHsl(hexToRgb(hex));
  const out = {};
  STEPS.forEach((step) => {
    out[step] = asChannels(hslToRgb([h, s, clamp(l * FACTORS[step], 0.5, 28)]));
  });
  return out;
};

export const buildTheme = (name) => {
  const t = THEMES[name] || THEMES[DEFAULT_THEME];
  const vars = {};
  const put = (prefix, scale) => Object.entries(scale).forEach(([k, v]) => { vars[`--${prefix}-${k}`] = v; });
  put('primary', colorScale(t.primary));
  put('accent', colorScale(t.accent));
  put('dark', bgScale(t.bg));
  return vars;
};

export const applyTheme = (name) => {
  const root = document.documentElement;
  const vars = buildTheme(name);
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  root.dataset.theme = THEMES[name] ? name : DEFAULT_THEME;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', `rgb(${vars['--dark-500'].split(' ').join(',')})`);
};

export const getSavedTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return THEMES[saved] ? saved : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
};

export const saveTheme = (name) => {
  try { localStorage.setItem(STORAGE_KEY, name); } catch { /* sem storage: tudo bem */ }
};

// Lê uma cor da paleta ativa (para canvas, que não enxerga classes do Tailwind).
export const themeColor = (token, alpha = 1) => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(token).trim() || '34 197 94';
  return `rgba(${raw.split(' ').join(',')},${alpha})`;
};
