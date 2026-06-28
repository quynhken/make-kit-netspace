# Design Tokens — @make-kits/shadcn-ds

All tokens are CSS custom properties on `:root`. Use them via **Tailwind semantic classes** —
never hardcode hex or oklch values in components.

---

## Color tokens → Tailwind classes

| CSS Variable | Tailwind class | Role |
|-------------|---------------|------|
| `--primary` | `bg-primary` / `text-primary` | Brand CTA, active state |
| `--primary-foreground` | `text-primary-foreground` | Text on primary background |
| `--secondary` | `bg-secondary` / `text-secondary` | Secondary surface |
| `--secondary-foreground` | `text-secondary-foreground` | Text on secondary |
| `--muted` | `bg-muted` | Subtle backgrounds |
| `--muted-foreground` | `text-muted-foreground` | Secondary text, descriptions |
| `--accent` | `bg-accent` | Hover/active accent surface |
| `--accent-foreground` | `text-accent-foreground` | Text on accent |
| `--destructive` | `bg-destructive` / `text-destructive` | Error, delete actions |
| `--background` | `bg-background` | Page background |
| `--foreground` | `text-foreground` | Primary text |
| `--card` | `bg-card` | Card / panel background |
| `--card-foreground` | `text-card-foreground` | Text inside cards |
| `--border` | `border-border` | Default border color |
| `--ring` | `ring-ring` | Focus ring color |
| `--radius` | `rounded-lg` etc. | Base border radius |

---

## Radius scale

| Class | Value | Usage |
|-------|-------|-------|
| `rounded-sm` | radius − 4px | Small chips, badges |
| `rounded-md` | radius − 2px | Buttons, inputs |
| `rounded-lg` | = radius (default 0.625rem) | Cards, panels |
| `rounded-xl` | radius + 4px | Modals, large cards |

---

## Light mode defaults

```
--primary:             #030213
--primary-foreground:  #ffffff
--secondary:           #eff2ff
--secondary-foreground:#030213
--muted:               #ececf0
--muted-foreground:    #717182
--accent:              #e9ebef
--accent-foreground:   #030213
--destructive:         #d4183d
--destructive-foreground:#ffffff
--background:          #ffffff
--foreground:          #111111
--card:                #ffffff
--card-foreground:     #111111
--border:              #e6e6e6
--ring:                #a3a3a3
--radius:              0.625rem
```

---

## Dark mode

Dark mode tokens are set via the `.dark` class on `<html>`.
All component styles use semantic classes so dark mode works automatically.

---

## Chart colors

Five chart colors available as `bg-chart-1` through `bg-chart-5` / `var(--chart-1)` … `var(--chart-5)`.

---

## Sidebar-specific tokens

| CSS Variable | Tailwind class |
|-------------|---------------|
| `--sidebar` | `bg-sidebar` |
| `--sidebar-foreground` | `text-sidebar-foreground` |
| `--sidebar-primary` | `bg-sidebar-primary` |
| `--sidebar-accent` | `bg-sidebar-accent` |
| `--sidebar-border` | `border-sidebar-border` |

---

## Usage rules

- **Always** use semantic classes (`bg-primary`, `text-muted-foreground`) — never hardcode hex.
- **Never** redefine tokens in component files — only override via `ThemeProvider` or CSS cascade.
- Use `cn()` from `@make-kits/shadcn-ds/utils` to merge Tailwind classes; never string-concatenate.

```tsx
import { cn } from "@make-kits/shadcn-ds/utils";

<div className={cn("flex gap-2", isActive && "bg-accent")} />
```
