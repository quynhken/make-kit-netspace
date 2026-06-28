# Design system guidelines — shadcn/ui Component Library

This project already has a working component library (React + TypeScript + Tailwind v4 + shadcn/ui, style "new-york", base color "neutral"). Treat the rules below as constraints, not suggestions — do not invent a different visual style.

## General rules

- Use the components already provided in `components/ui` and `components/blocks` instead of writing new ones from scratch. If a needed component is missing, build it in the same style as the existing ones (same prop patterns, same `cn()` utility, same `data-slot` attribute convention) rather than introducing a new pattern.
- Do not change color values, border radius, spacing scale, or font stack unless explicitly asked to.
- Use Tailwind utility classes only. Do not write custom CSS files or inline `style` objects for things Tailwind already covers.
- Keep one component per file. Use named exports, not default exports, for UI components.
- Use `lucide-react` for icons — do not introduce a different icon library.
- Prefer composition over configuration: build new screens by combining `Card`, `Table`, `Dialog`, etc., rather than adding new variant props to existing components.
- Every interactive element needs visible keyboard focus and proper ARIA attributes. The existing components already follow this — preserve it when extending them.

## Components already available

| Component | Import path | Notes |
|---|---|---|
| Button | `components/ui/button` | variants: `default`, `secondary`, `outline`, `ghost`, `link`, `destructive`. sizes: `default`, `sm`, `lg`, `icon` |
| Input | `components/ui/input` | standard text input, supports all native input types |
| Label | `components/ui/label` | pair with Input for forms |
| Dialog | `components/ui/dialog` | modal — `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter` |
| Card | `components/ui/card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `CardAction` |
| Table | `components/ui/table` | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `TableCaption` |
| Sidebar | `components/ui/sidebar` | full app sidebar system — `SidebarProvider`, `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarInset`, `SidebarTrigger` |
| Navbar | `components/blocks/navbar` | custom composite block (not in shadcn's default registry) built from NavigationMenu + Avatar + DropdownMenu + Sheet. Props: `brand`, `links`, `user`, `onLogout`, `showNotifications` |
| Toast | `components/ui/sonner` | mount `<Toaster />` once at the root layout, then call `toast()`, `toast.success()`, `toast.error()` from `sonner` anywhere |

Supporting primitives already included (used internally by the above, available to reuse): `Avatar`, `Separator`, `Sheet`, `Skeleton`, `Tooltip`, `NavigationMenu`, `DropdownMenu`.

## Design tokens (do not redefine — reference these exact values)

Colors use OKLCH and are defined as CSS variables with light/dark mode support via a `.dark` class. Always reference colors through Tailwind's semantic classes (`bg-primary`, `text-foreground`, `border-border`, etc.) — never hardcode hex/oklch values in components.

**Radius:** base radius is `0.625rem` (`--radius`). Derived scale: `--radius-sm` = radius − 4px, `--radius-md` = radius − 2px, `--radius-lg` = radius, `--radius-xl` = radius + 4px.

**Light mode tokens:**
```
background: oklch(1 0 0)
foreground: oklch(0.145 0 0)
card: oklch(1 0 0)
card-foreground: oklch(0.145 0 0)
popover: oklch(1 0 0)
popover-foreground: oklch(0.145 0 0)
primary: oklch(0.205 0 0)
primary-foreground: oklch(0.985 0 0)
secondary: oklch(0.97 0 0)
secondary-foreground: oklch(0.205 0 0)
muted: oklch(0.97 0 0)
muted-foreground: oklch(0.556 0 0)
accent: oklch(0.97 0 0)
accent-foreground: oklch(0.205 0 0)
destructive: oklch(0.577 0.245 27.325)
destructive-foreground: oklch(0.985 0 0)
border: oklch(0.922 0 0)
input: oklch(0.922 0 0)
ring: oklch(0.708 0 0)
sidebar: oklch(0.985 0 0)
sidebar-foreground: oklch(0.145 0 0)
sidebar-primary: oklch(0.205 0 0)
sidebar-primary-foreground: oklch(0.985 0 0)
sidebar-accent: oklch(0.97 0 0)
sidebar-accent-foreground: oklch(0.205 0 0)
sidebar-border: oklch(0.922 0 0)
sidebar-ring: oklch(0.708 0 0)
chart-1: oklch(0.646 0.222 41.116)
chart-2: oklch(0.6 0.118 184.704)
chart-3: oklch(0.398 0.07 227.392)
chart-4: oklch(0.828 0.189 84.429)
chart-5: oklch(0.769 0.188 70.08)
```

**Dark mode tokens (applied via `.dark` class):**
```
background: oklch(0.145 0 0)
foreground: oklch(0.985 0 0)
card: oklch(0.205 0 0)
card-foreground: oklch(0.985 0 0)
popover: oklch(0.205 0 0)
popover-foreground: oklch(0.985 0 0)
primary: oklch(0.922 0 0)
primary-foreground: oklch(0.205 0 0)
secondary: oklch(0.269 0 0)
secondary-foreground: oklch(0.985 0 0)
muted: oklch(0.269 0 0)
muted-foreground: oklch(0.708 0 0)
accent: oklch(0.269 0 0)
accent-foreground: oklch(0.985 0 0)
destructive: oklch(0.704 0.191 22.216)
destructive-foreground: oklch(0.985 0 0)
border: oklch(1 0 0 / 10%)
input: oklch(1 0 0 / 15%)
ring: oklch(0.556 0 0)
sidebar: oklch(0.205 0 0)
sidebar-foreground: oklch(0.985 0 0)
sidebar-primary: oklch(0.488 0.243 264.376)
sidebar-primary-foreground: oklch(0.985 0 0)
sidebar-accent: oklch(0.269 0 0)
sidebar-accent-foreground: oklch(0.985 0 0)
sidebar-border: oklch(1 0 0 / 10%)
sidebar-ring: oklch(0.556 0 0)
chart-1: oklch(0.488 0.243 264.376)
chart-2: oklch(0.696 0.17 162.48)
chart-3: oklch(0.769 0.188 70.08)
chart-4: oklch(0.627 0.265 303.9)
chart-5: oklch(0.645 0.246 16.439)
```

## File/folder conventions

```
components/
  ui/        ← primitive components, one per file, matching shadcn's own structure
  blocks/    ← composite components built from multiple primitives (e.g. Navbar)
lib/
  utils.ts   ← cn() helper — always use this to merge Tailwind classes, never string-concat classNames
hooks/
  use-mobile.ts  ← responsive breakpoint hook used by Sidebar
```

When asked to add a new primitive (e.g. Select, Tabs, Accordion), place it in `components/ui/<name>.tsx`, follow the same `data-slot` and `cn()` patterns as the existing files, and use Radix UI primitives under the hood when an accessible interaction pattern is needed (dropdown, dialog, tooltip, etc.) — this matches how every existing component in this library is built.