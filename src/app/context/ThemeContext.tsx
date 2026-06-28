import { createContext, useContext, useState, useEffect, useCallback } from "react";

export type TokenKey =
  | "--primary" | "--primary-foreground"
  | "--secondary" | "--secondary-foreground"
  | "--muted" | "--muted-foreground"
  | "--accent" | "--accent-foreground"
  | "--destructive" | "--destructive-foreground"
  | "--background" | "--foreground"
  | "--card" | "--card-foreground"
  | "--border" | "--ring"
  | "--radius";

export type TokenMap = Record<TokenKey, string>;

export const DEFAULT_TOKENS: TokenMap = {
  "--primary":                "#030213",
  "--primary-foreground":     "#ffffff",
  "--secondary":              "#eff2ff",
  "--secondary-foreground":   "#030213",
  "--muted":                  "#ececf0",
  "--muted-foreground":       "#717182",
  "--accent":                 "#e9ebef",
  "--accent-foreground":      "#030213",
  "--destructive":            "#d4183d",
  "--destructive-foreground": "#ffffff",
  "--background":             "#ffffff",
  "--foreground":             "#111111",
  "--card":                   "#ffffff",
  "--card-foreground":        "#111111",
  "--border":                 "#e6e6e6",
  "--ring":                   "#a3a3a3",
  "--radius":                 "0.625rem",
};

export type Preset = { name: string; tokens: Partial<TokenMap> };

export const PRESETS: Preset[] = [
  {
    name: "Default",
    tokens: {
      "--primary": "#030213",
      "--primary-foreground": "#ffffff",
      "--secondary": "#eff2ff",
      "--secondary-foreground": "#030213",
      "--muted": "#ececf0",
      "--muted-foreground": "#717182",
      "--accent": "#e9ebef",
      "--accent-foreground": "#030213",
      "--destructive": "#d4183d",
      "--background": "#ffffff",
      "--foreground": "#111111",
      "--card": "#ffffff",
      "--card-foreground": "#111111",
      "--border": "#e6e6e6",
      "--ring": "#a3a3a3",
      "--radius": "0.625rem",
    },
  },
  {
    name: "Ocean",
    tokens: {
      "--primary": "#1d4ed8",
      "--primary-foreground": "#ffffff",
      "--secondary": "#dbeafe",
      "--secondary-foreground": "#1e3a8a",
      "--muted": "#e0f2fe",
      "--muted-foreground": "#0369a1",
      "--accent": "#bfdbfe",
      "--accent-foreground": "#1e3a8a",
      "--destructive": "#dc2626",
      "--background": "#f0f9ff",
      "--foreground": "#0c1a2e",
      "--card": "#ffffff",
      "--card-foreground": "#0c1a2e",
      "--border": "#bfdbfe",
      "--ring": "#93c5fd",
      "--radius": "0.625rem",
    },
  },
  {
    name: "Forest",
    tokens: {
      "--primary": "#15803d",
      "--primary-foreground": "#ffffff",
      "--secondary": "#dcfce7",
      "--secondary-foreground": "#14532d",
      "--muted": "#f0fdf4",
      "--muted-foreground": "#166534",
      "--accent": "#bbf7d0",
      "--accent-foreground": "#14532d",
      "--destructive": "#dc2626",
      "--background": "#f7fdf7",
      "--foreground": "#0f2a19",
      "--card": "#ffffff",
      "--card-foreground": "#0f2a19",
      "--border": "#bbf7d0",
      "--ring": "#86efac",
      "--radius": "0.5rem",
    },
  },
  {
    name: "Sunset",
    tokens: {
      "--primary": "#ea580c",
      "--primary-foreground": "#ffffff",
      "--secondary": "#fff7ed",
      "--secondary-foreground": "#7c2d12",
      "--muted": "#fef3c7",
      "--muted-foreground": "#92400e",
      "--accent": "#fed7aa",
      "--accent-foreground": "#7c2d12",
      "--destructive": "#dc2626",
      "--background": "#fffbf5",
      "--foreground": "#1a0a00",
      "--card": "#ffffff",
      "--card-foreground": "#1a0a00",
      "--border": "#fed7aa",
      "--ring": "#fdba74",
      "--radius": "0.75rem",
    },
  },
  {
    name: "Violet",
    tokens: {
      "--primary": "#7c3aed",
      "--primary-foreground": "#ffffff",
      "--secondary": "#f5f3ff",
      "--secondary-foreground": "#4c1d95",
      "--muted": "#ede9fe",
      "--muted-foreground": "#6d28d9",
      "--accent": "#ddd6fe",
      "--accent-foreground": "#4c1d95",
      "--destructive": "#dc2626",
      "--background": "#faf9ff",
      "--foreground": "#1a0050",
      "--card": "#ffffff",
      "--card-foreground": "#1a0050",
      "--border": "#ddd6fe",
      "--ring": "#c4b5fd",
      "--radius": "0.875rem",
    },
  },
  {
    name: "Slate",
    tokens: {
      "--primary": "#334155",
      "--primary-foreground": "#f8fafc",
      "--secondary": "#f1f5f9",
      "--secondary-foreground": "#1e293b",
      "--muted": "#f1f5f9",
      "--muted-foreground": "#64748b",
      "--accent": "#e2e8f0",
      "--accent-foreground": "#1e293b",
      "--destructive": "#dc2626",
      "--background": "#f8fafc",
      "--foreground": "#0f172a",
      "--card": "#ffffff",
      "--card-foreground": "#0f172a",
      "--border": "#e2e8f0",
      "--ring": "#94a3b8",
      "--radius": "0.375rem",
    },
  },
  {
    name: "Thiên Khôi",
    tokens: {
      "--primary": "#da1f26",
      "--primary-foreground": "#ffffff",
      "--secondary": "#f7f7f8",
      "--secondary-foreground": "#16181d",
      "--muted": "#edeef0",
      "--muted-foreground": "#4d525b",
      "--accent": "#fdecec",
      "--accent-foreground": "#8f1318",
      "--destructive": "#d32029",
      "--destructive-foreground": "#ffffff",
      "--background": "#ffffff",
      "--foreground": "#16181d",
      "--card": "#ffffff",
      "--card-foreground": "#16181d",
      "--border": "#e3e4e6",
      "--ring": "#da1f26",
      "--radius": "1rem",
    },
  },
  {
    name: "NetSpace",
    tokens: {
      "--primary": "#1eaaff",
      "--primary-foreground": "#ffffff",
      "--secondary": "#eef3fb",
      "--secondary-foreground": "#131313",
      "--muted": "#eef3fb",
      "--muted-foreground": "#595959",
      "--accent": "#e8e2ff",
      "--accent-foreground": "#5b2bc4",
      "--destructive": "#f86880",
      "--destructive-foreground": "#ffffff",
      "--background": "#ffffff",
      "--foreground": "#131313",
      "--card": "#ffffff",
      "--card-foreground": "#131313",
      "--border": "#e4e9f3",
      "--ring": "#1eaaff",
      "--radius": "1rem",
    },
  },
  {
    name: "AntCMS",
    tokens: {
      "--primary": "#fe5b11",
      "--primary-foreground": "#ffffff",
      "--secondary": "#f5f6f8",
      "--secondary-foreground": "#1a1c21",
      "--muted": "#f5f6f8",
      "--muted-foreground": "#737a8c",
      "--accent": "#fff7f3",
      "--accent-foreground": "#c23d00",
      "--destructive": "#dc2626",
      "--destructive-foreground": "#ffffff",
      "--background": "#ffffff",
      "--foreground": "#1a1c21",
      "--card": "#ffffff",
      "--card-foreground": "#1a1c21",
      "--border": "#eaecf0",
      "--ring": "#fe5b11",
      "--radius": "0.375rem",
    },
  },
];

export type ThemeContextValue = {
  tokens: TokenMap;
  setToken: (key: TokenKey, value: string) => void;
  applyPreset: (preset: Preset) => void;
  resetTokens: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [tokens, setTokens] = useState<TokenMap>({ ...DEFAULT_TOKENS });

  const applyToDOM = useCallback((map: TokenMap) => {
    const root = document.documentElement;
    Object.entries(map).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, []);

  useEffect(() => {
    applyToDOM(tokens);
  }, [tokens, applyToDOM]);

  const setToken = useCallback((key: TokenKey, value: string) => {
    setTokens((prev) => {
      const next = { ...prev, [key]: value };
      document.documentElement.style.setProperty(key, value);
      return next;
    });
  }, []);

  const applyPreset = useCallback((preset: Preset) => {
    setTokens((prev) => {
      const next = { ...prev, ...preset.tokens };
      applyToDOM(next as TokenMap);
      return next as TokenMap;
    });
  }, [applyToDOM]);

  const resetTokens = useCallback(() => {
    setTokens({ ...DEFAULT_TOKENS });
    applyToDOM(DEFAULT_TOKENS);
  }, [applyToDOM]);

  return (
    <ThemeContext.Provider value={{ tokens, setToken, applyPreset, resetTokens }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
