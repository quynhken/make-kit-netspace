# Theme Presets — @make-kits/shadcn-ds

The kit ships with **9 built-in presets** selectable via `ThemeCustomizer` or programmatically via `useTheme`.

---

## Preset list

| Preset | Primary | Character |
|--------|---------|-----------|
| **Default** | `#030213` near-black | Neutral, minimal |
| **Ocean** | `#1d4ed8` blue | Corporate, trustworthy |
| **Forest** | `#15803d` green | Eco, health |
| **Sunset** | `#ea580c` orange | Warm, energetic |
| **Violet** | `#7c3aed` purple | Tech, creative |
| **Slate** | `#334155` slate | B2B, data-heavy |
| **Thiên Khôi** | `#da1f26` red | Real estate, enterprise VN |
| **NetSpace** | `#1eaaff` sky blue | SaaS, gradient-rich |
| **AntCMS** | `#fe5b11` orange ember | Editorial, newsroom |

---

## Programmatic usage

```tsx
import { useTheme, PRESETS } from "@make-kits/shadcn-ds/theme";

function MyComponent() {
  const { applyPreset, tokens, setToken, resetTokens } = useTheme();

  return (
    <>
      {/* Apply a named preset */}
      <button onClick={() => applyPreset(PRESETS.find(p => p.name === "Thiên Khôi")!)}>
        Thiên Khôi theme
      </button>

      {/* Override a single token */}
      <button onClick={() => setToken("--primary", "#7c3aed")}>
        Purple primary
      </button>

      {/* Reset to defaults */}
      <button onClick={resetTokens}>Reset</button>
    </>
  );
}
```

---

## ThemeCustomizer component

Drop the ready-made customizer panel anywhere — it opens as a Sheet from the right:

```tsx
import { ThemeCustomizer } from "@make-kits/shadcn-ds/theme-customizer";

<ThemeCustomizer />   // renders a "Customize" Button that opens the Sheet
```

Panel includes:
- **Preset grid** (all 9 presets with color swatches)
- **Per-token color pickers** for Brand, Surface, Neutral, Border/Ring
- **Border radius picker** (7 steps: None → 2XL)
- **Copy CSS** — copies current `:root { }` block to clipboard
- **Reset to defaults**

---

## Token schema

Each preset is a `Partial<TokenMap>`. Tokens that are not overridden fall back to the defaults.

```ts
type TokenKey =
  | "--primary" | "--primary-foreground"
  | "--secondary" | "--secondary-foreground"
  | "--muted" | "--muted-foreground"
  | "--accent" | "--accent-foreground"
  | "--destructive" | "--destructive-foreground"
  | "--background" | "--foreground"
  | "--card" | "--card-foreground"
  | "--border" | "--ring"
  | "--radius";
```

Changes are applied via `document.documentElement.style.setProperty(token, value)` — live, no reload.

---

## Thiên Khôi preset detail

Derived from [thienkhoi.com](https://thienkhoi.com/) brand identity.

```
primary:              #da1f26  (Thiên Khôi Red)
primary-foreground:   #ffffff
secondary:            #f7f7f8  (neutral-50)
muted:                #edeef0  (neutral-100)
muted-foreground:     #4d525b  (neutral-600)
accent:               #fdecec  (red tint, primary-tint)
accent-foreground:    #8f1318  (primary-press)
destructive:          #d32029
background:           #ffffff
foreground:           #16181d  (ink)
border:               #e3e4e6
ring:                 #da1f26
radius:               1rem     (card uses rounded-xl/pill buttons)
```

---

## NetSpace preset detail

Derived from [netspace.vn](https://netspace.vn) brand system.

```
primary:              #1eaaff  (sky blue)
primary-foreground:   #ffffff
secondary:            #eef3fb  (hero-surface)
muted:                #eef3fb
muted-foreground:     #595959
accent:               #e8e2ff  (soft purple)
accent-foreground:    #5b2bc4
destructive:          #f86880  (ns-pink)
background:           #ffffff
foreground:           #131313
border:               #e4e9f3
ring:                 #1eaaff
radius:               1rem
```

---

## AntCMS preset detail

Derived from AntCMS Design System v1.1 (Orange Ember theme).

```
primary:              #fe5b11  (Orange Ember 500)
primary-foreground:   #ffffff
secondary:            #f5f6f8  (ink-50)
muted:                #f5f6f8
muted-foreground:     #737a8c  (ink-500)
accent:               #fff7f3  (primary-50)
accent-foreground:    #c23d00  (ember-700)
destructive:          #dc2626
background:           #ffffff
foreground:           #1a1c21  (ink-900)
border:               #eaecf0  (ink-100)
ring:                 #fe5b11
radius:               0.375rem  (B2B tool — tighter radius)
```
