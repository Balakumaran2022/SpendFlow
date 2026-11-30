import { createContext, useContext, useEffect, useState } from 'react';
import { THEME_PRESETS, DEFAULT_CUSTOMIZATION } from '../constants/themes';

const ThemeContext = createContext(null);
const CUSTOM_KEY = 'expensio_customization';
const LEGACY_THEME_KEY = 'spendflow_theme';

function loadInitialCustomization() {
  try {
    const saved = localStorage.getItem(CUSTOM_KEY);
    if (saved) {
      return { ...DEFAULT_CUSTOMIZATION, ...JSON.parse(saved) };
    }
    const legacy = localStorage.getItem(LEGACY_THEME_KEY);
    if (legacy === 'light' || legacy === 'dark') {
      return { ...DEFAULT_CUSTOMIZATION, mode: legacy };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CUSTOMIZATION;
}

export function resolveIsDark(mode) {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

export function applyCustomizationToRoot(config) {
  const root = document.documentElement;
  const isDark = resolveIsDark(config.mode);

  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  const presetObj = THEME_PRESETS.find(p => p.id === config.preset) || THEME_PRESETS[0];
  const palette = isDark ? presetObj.dark : presetObj.light;
  const accent = config.accent || presetObj.accent;

  root.style.setProperty('--bg-main', palette.main);
  root.style.setProperty('--bg-sidebar', palette.sidebar);
  root.style.setProperty('--bg-header', palette.header);
  root.style.setProperty('--bg-card', palette.card);
  root.style.setProperty('--bg-elevated', palette.elevated);
  root.style.setProperty('--bg-input', palette.input);
  root.style.setProperty('--border-subtle', palette.border);
  root.style.setProperty('--text-main', isDark ? '#F8FAFC' : '#0F172A');
  root.style.setProperty('--text-secondary', isDark ? '#94A3B8' : '#64748B');
  root.style.setProperty('--text-muted', isDark ? '#64748B' : '#94A3B8');
  root.style.setProperty('--accent-primary', accent);

  root.style.setProperty('--background', palette.main);
  root.style.setProperty('--foreground', isDark ? '#F8FAFC' : '#0F172A');
  root.style.setProperty('--card', palette.card);
  root.style.setProperty('--card-foreground', isDark ? '#F8FAFC' : '#0F172A');
  root.style.setProperty('--border', palette.border);
  root.style.setProperty('--input', palette.border);

  // Border Radius
  const radiusMap = { small: '0.5rem', medium: '1rem', large: '1.5rem' };
  root.style.setProperty('--radius-card', radiusMap[config.radius] || '1rem');

  // Font size
  const fontMap = { small: '14px', medium: '16px', large: '17.5px' };
  root.style.fontSize = fontMap[config.fontSize] || '16px';

  // Data attributes for card style, density, and motion
  root.setAttribute('data-card-style', config.cardStyle || 'elevated');
  root.setAttribute('data-density', config.density || 'comfortable');
  root.setAttribute('data-motion', config.animation || 'smooth');
}

export function ThemeProvider({ children }) {
  const [customization, setCustomization] = useState(loadInitialCustomization);

  const isDark = resolveIsDark(customization.mode);
  const theme = isDark ? 'dark' : 'light';

  useEffect(() => {
    applyCustomizationToRoot(customization);
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customization));
      localStorage.setItem(LEGACY_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [customization, isDark]);

  // Listen for OS theme changes when mode === 'system'
  useEffect(() => {
    if (customization.mode !== 'system' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => applyCustomizationToRoot(customization);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [customization]);

  const toggle = () => {
    setCustomization(prev => ({
      ...prev,
      mode: resolveIsDark(prev.mode) ? 'light' : 'dark',
    }));
  };

  const updateCustomization = (patch) => {
    setCustomization(prev => ({ ...prev, ...patch }));
  };

  const resetCustomization = () => {
    setCustomization(DEFAULT_CUSTOMIZATION);
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      isDark,
      customization,
      updateCustomization,
      resetCustomization,
      toggle,
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
