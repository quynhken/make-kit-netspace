# Layout Patterns — @make-kits/shadcn-ds

---

## Admin Dashboard Layout

The kit includes the Admin Dashboard shell (derived from Figma template).

### Structure

```
┌─────────────────────────────────────────────────┐
│  bg-[#f7faff]  (page background)                │
│  ┌──────────┐  ┌─ p-4 gutter ─────────────────┐ │
│  │ Sidebar  │  │ ┌─ white card rounded-[20px] ┐│ │
│  │ bg-      │  │ │  Topbar (h-14, border-b)   ││ │
│  │ [#f7faff]│  │ │  Description bar           ││ │
│  │          │  │ │  Content (overflow-auto)   ││ │
│  └──────────┘  │ └────────────────────────────┘│ │
│                └───────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

### Code

```tsx
import {
  SidebarProvider, Sidebar, SidebarHeader, SidebarContent,
  SidebarGroup, SidebarGroupLabel, SidebarGroupContent,
  SidebarMenu, SidebarMenuItem, SidebarMenuButton,
  SidebarInset, SidebarTrigger,
} from "@make-kits/shadcn-ds/sidebar";

export default function App() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#f7faff]">

        {/* Sidebar — same tint as page bg */}
        <Sidebar className="[&_[data-slot=sidebar-inner]]:bg-[#f7faff]">
          <SidebarHeader className="px-4 py-3">
            {/* Logo / brand */}
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Section</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>Nav item</SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        {/* Main — 16px gutter → white rounded card */}
        <SidebarInset className="bg-[#f7faff] p-4">
          <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-[20px] border border-[rgba(29,73,166,0.1)] bg-white">

            {/* Topbar inside the card */}
            <header className="flex h-14 shrink-0 items-center justify-between border-b border-[rgba(29,73,166,0.1)] px-4">
              <SidebarTrigger />
              {/* actions */}
            </header>

            {/* Optional sub-header / breadcrumb */}
            <div className="border-b border-[rgba(29,73,166,0.05)] bg-muted/40 px-6 py-2">
              <p className="text-muted-foreground text-sm">Page description</p>
            </div>

            {/* Scrollable content */}
            <main className="min-h-0 flex-1 overflow-auto p-6">
              {/* page content */}
            </main>

          </div>
        </SidebarInset>

      </div>
    </SidebarProvider>
  );
}
```

### Key values

| Property | Value | Source |
|----------|-------|--------|
| Page background | `#f7faff` | Figma template |
| Sidebar background | `#f7faff` | Same as page |
| Sidebar border | none | Clean flat look |
| Content card radius | `20px` | Figma template |
| Content card border | `rgba(29,73,166,0.1)` | Figma template |
| Content card gutter | `16px` (`p-4`) | Figma template |
| Topbar height | `56px` (`h-14`) | Figma template |
| Topbar border | `rgba(29,73,166,0.1)` | Figma template |

---

## Responsive notes

The `Sidebar` component handles mobile automatically:
- Desktop: fixed sidebar visible
- Mobile: Sheet overlay triggered by `SidebarTrigger`

No extra code needed — the sidebar system reads `useIsMobile()` internally.
