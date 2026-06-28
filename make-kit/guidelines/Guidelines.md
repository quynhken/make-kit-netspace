# @make-kits/shadcn-ds — Design System Kit

**Version:** 1.0.0  
**Stack:** React 18 · Tailwind CSS v4 · shadcn/ui (new-york, neutral base) · Radix UI  
**Font:** System UI (override via CSS variable or ThemeCustomizer)

---

## Quick orientation

This kit provides a complete, production-ready design system with:

- **25+ UI components** (shadcn/ui primitives on Radix UI)
- **Design token system** (CSS custom properties, live-switchable)
- **9 theme presets** including Thiên Khôi, NetSpace and AntCMS
- **Theme Customizer** — live color picker that writes to CSS vars
- **Admin Dashboard layout** shell (Figma-derived)

---

## MANDATORY rules for AI agents

1. **Always check this kit first** before creating any UI element.
2. **Never create custom buttons, inputs, cards, tables, dialogs, modals, dropdowns** — use the kit versions.
3. **Never hardcode hex or oklch color values** — use Tailwind semantic classes (`bg-primary`, `text-muted-foreground`, etc.).
4. **Never use a different icon library** — use `lucide-react` only.
5. **Always use `cn()` from `@make-kits/shadcn-ds/utils`** to merge Tailwind classes.
6. **Layout divs, flex/grid wrappers** are fine to write freely.

---

## Required reading (load all before coding)

| File | Contents |
|------|----------|
| **[setup.md](./setup.md)** | Installation, path alias, ThemeProvider |
| **[components.md](./components.md)** | Full component catalog with code examples |
| **[tokens.md](./tokens.md)** | CSS variables → Tailwind class mapping |
| **[themes.md](./themes.md)** | 9 presets, ThemeCustomizer usage, per-preset token values |
| **[layout.md](./layout.md)** | Admin Dashboard shell with topbar, sidebar and card layout |

---

## Component quick-reference

| Need | Import |
|------|--------|
| Button | `@make-kits/shadcn-ds/button` → `Button` |
| Card | `@make-kits/shadcn-ds/card` → `Card CardHeader CardTitle CardDescription CardContent CardFooter CardAction` |
| Input | `@make-kits/shadcn-ds/input` → `Input` |
| Label | `@make-kits/shadcn-ds/label` → `Label` |
| Select | `@make-kits/shadcn-ds/select` → `Select SelectTrigger SelectValue SelectContent SelectItem` |
| Textarea | `@make-kits/shadcn-ds/textarea` → `Textarea` |
| Checkbox | `@make-kits/shadcn-ds/checkbox` → `Checkbox` |
| Switch | `@make-kits/shadcn-ds/switch` → `Switch` |
| Table | `@make-kits/shadcn-ds/table` → `Table TableHeader TableBody TableRow TableHead TableCell TableFooter TableCaption` |
| Badge | `@make-kits/shadcn-ds/badge` → `Badge` |
| Avatar | `@make-kits/shadcn-ds/avatar` → `Avatar AvatarImage AvatarFallback` |
| Dialog | `@make-kits/shadcn-ds/dialog` → `Dialog DialogTrigger DialogContent DialogHeader DialogTitle DialogDescription DialogFooter DialogClose` |
| Sheet | `@make-kits/shadcn-ds/sheet` → `Sheet SheetTrigger SheetContent SheetHeader SheetTitle SheetDescription SheetFooter SheetClose` |
| Tabs | `@make-kits/shadcn-ds/tabs` → `Tabs TabsList TabsTrigger TabsContent` |
| Dropdown | `@make-kits/shadcn-ds/dropdown-menu` → `DropdownMenu DropdownMenuTrigger DropdownMenuContent DropdownMenuItem DropdownMenuSeparator DropdownMenuLabel DropdownMenuCheckboxItem DropdownMenuRadioGroup DropdownMenuRadioItem DropdownMenuSub DropdownMenuSubTrigger DropdownMenuSubContent` |
| Sidebar | `@make-kits/shadcn-ds/sidebar` → `SidebarProvider Sidebar SidebarHeader SidebarContent SidebarGroup SidebarGroupLabel SidebarGroupContent SidebarMenu SidebarMenuItem SidebarMenuButton SidebarInset SidebarTrigger` |
| Alert | `@make-kits/shadcn-ds/alert` → `Alert AlertTitle AlertDescription` |
| Separator | `@make-kits/shadcn-ds/separator` → `Separator` |
| Skeleton | `@make-kits/shadcn-ds/skeleton` → `Skeleton` |
| Tooltip | `@make-kits/shadcn-ds/tooltip` → `Tooltip TooltipTrigger TooltipContent TooltipProvider` |
| Accordion | `@make-kits/shadcn-ds/accordion` → `Accordion AccordionItem AccordionTrigger AccordionContent` |
| Breadcrumb | `@make-kits/shadcn-ds/breadcrumb` → `Breadcrumb BreadcrumbList BreadcrumbItem BreadcrumbLink BreadcrumbSeparator BreadcrumbPage` |
| Pagination | `@make-kits/shadcn-ds/pagination` → `Pagination PaginationContent PaginationItem PaginationLink PaginationNext PaginationPrevious` |
| Progress | `@make-kits/shadcn-ds/progress` → `Progress` |
| Slider | `@make-kits/shadcn-ds/slider` → `Slider` |
| Toast | `@make-kits/shadcn-ds/sonner` → mount `<Toaster />` once, call `toast()` / `toast.success()` / `toast.error()` from `sonner` |
| Utils | `@make-kits/shadcn-ds/utils` → `cn` |
| Theme | `@make-kits/shadcn-ds/theme` → `ThemeProvider useTheme PRESETS DEFAULT_TOKENS` |
| Customizer | `@make-kits/shadcn-ds/theme-customizer` → `ThemeCustomizer` |

---

## Variant summary

### Button variants
`default` · `secondary` · `outline` · `ghost` · `link` · `destructive`

### Button sizes
`default` · `sm` · `lg` · `icon`

### Badge variants
`default` · `secondary` · `outline` · `destructive`

### Sheet sides
`right` (default) · `left` · `top` · `bottom`

---

## When to use what

| Scenario | Component |
|----------|-----------|
| Primary action (save, submit, create) | `Button` default |
| Secondary action (cancel, back) | `Button` outline or ghost |
| Dangerous action (delete, remove) | `Button` destructive |
| Status label (Active, Pending, Error) | `Badge` |
| User identity / initials | `Avatar` + `AvatarFallback` |
| Data list | `Table` |
| Form with many fields | `Card` + `Input` + `Label` + `Select` |
| Confirmation prompt | `Dialog` |
| Side panel / filter drawer | `Sheet` |
| Navigation switching | `Tabs` |
| Contextual actions (row actions) | `DropdownMenu` |
| App-wide navigation | `Sidebar` |
| Notification system | Sonner `toast()` |
| Inline page alert | `Alert` |

---

## Theme system summary

```tsx
// Wrap once at app root
<ThemeProvider>
  <App />
</ThemeProvider>

// Apply preset anywhere
const { applyPreset, PRESETS } = useTheme();
applyPreset(PRESETS.find(p => p.name === "AntCMS"));

// Override one token
const { setToken } = useTheme();
setToken("--primary", "#7c3aed");

// Drop-in customizer panel
<ThemeCustomizer />
```

---

## Do's and Don'ts

### ✅ Do
- Use kit components for every UI element — they're already accessible, keyboard-navigable and themed
- Use `asChild` on `DialogTrigger` / `SheetTrigger` / `DropdownMenuTrigger` when wrapping a `Button` (forwardRef is implemented)
- Provide `key` props on every list item
- Use `React.Fragment` with `key` instead of bare `<>` when mapping over groups that render multiple siblings

### ❌ Don't
- Don't create raw `<button>`, `<input>`, `<select>`, `<textarea>` elements — always use kit components
- Don't hardcode colors — use semantic Tailwind classes
- Don't import from another icon library — use `lucide-react`
- Don't add `forwardRef` yourself to kit components — it's already done
- Don't use `<>` as a keyed fragment in lists — use `<React.Fragment key={...}>`
