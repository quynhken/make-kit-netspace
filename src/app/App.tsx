import { useState } from "react";
import {
  SquareMousePointerIcon, LayoutPanelTopIcon, TextCursorInputIcon,
  TableIcon, PanelTopIcon, TagIcon, CircleUserIcon, ChevronDownSquareIcon,
  GalleryHorizontalIcon, PanelRightIcon, BarChart3Icon, PaletteIcon,
  LockIcon, LayoutDashboardIcon, UsersIcon, BuildingIcon,
  ShoppingBagIcon, ShoppingCartIcon, SettingsIcon, BellIcon,
  FolderIcon, SearchIcon,
} from "lucide-react";

import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarProvider,
  SidebarTrigger,
} from "./components/ui/sidebar";
import { Badge } from "./components/ui/badge";

import { ThemeProvider } from "./context/ThemeContext";
import { ThemeCustomizer } from "./components/ThemeCustomizer";

// Component showcases
import { DesignTokenShowcase } from "./components/showcase/DesignTokenShowcase";
import { ButtonShowcase }      from "./components/showcase/ButtonShowcase";
import { CardShowcase }        from "./components/showcase/CardShowcase";
import { InputShowcase }       from "./components/showcase/InputShowcase";
import { TableShowcase }       from "./components/showcase/TableShowcase";
import { DialogShowcase }      from "./components/showcase/DialogShowcase";
import { BadgeShowcase }       from "./components/showcase/BadgeShowcase";
import { AvatarShowcase }      from "./components/showcase/AvatarShowcase";
import { DropdownShowcase }    from "./components/showcase/DropdownShowcase";
import { TabsShowcase }        from "./components/showcase/TabsShowcase";
import { SheetShowcase }       from "./components/showcase/SheetShowcase";

// Demo apps
import { AuthDemo }          from "./components/demo/AuthDemo";
import { DashboardDemo }     from "./components/demo/DashboardDemo";
import { UserManagementDemo} from "./components/demo/UserManagementDemo";
import { OrganizationDemo }  from "./components/demo/OrganizationDemo";
import { ProductDemo }       from "./components/demo/ProductDemo";
import { OrdersDemo }        from "./components/demo/OrdersDemo";
import { SettingsDemo }      from "./components/demo/SettingsDemo";
import { NotificationsDemo } from "./components/demo/NotificationsDemo";
import { FileManagerDemo }   from "./components/demo/FileManagerDemo";
import { SearchDemo }        from "./components/demo/SearchDemo";

/* ─────────────────────────────────────────────
   Page registry
───────────────────────────────────────────── */
type PageId =
  | "tokens"
  | "button" | "card" | "input" | "table" | "dialog"
  | "badge" | "avatar" | "dropdown" | "tabs" | "sheet"
  | "demo-auth" | "demo-dashboard" | "demo-users" | "demo-org"
  | "demo-product" | "demo-orders" | "demo-settings"
  | "demo-notifications" | "demo-files" | "demo-search";

type NavItem = { id: PageId; label: string; icon: React.ElementType; description: string };

const tokenItem: NavItem = {
  id: "tokens", label: "Design Tokens", icon: PaletteIcon,
  description: "Color, typography, spacing, radius, effects, layout and component tokens",
};

const componentItems: NavItem[] = [
  { id: "button",   label: "Button",       icon: SquareMousePointerIcon,  description: "Variants, sizes, icons and states" },
  { id: "card",     label: "Card",         icon: LayoutPanelTopIcon,      description: "Text cards and image card patterns" },
  { id: "input",    label: "Input",        icon: TextCursorInputIcon,     description: "Types, states, icons and combined layouts" },
  { id: "table",    label: "Table",        icon: TableIcon,               description: "Searchable table with avatar, badge and footer" },
  { id: "dialog",   label: "Dialog",       icon: PanelTopIcon,            description: "Informational, edit form and destructive dialogs" },
  { id: "badge",    label: "Badge",        icon: TagIcon,                 description: "Variants, icons, counters and inline usage" },
  { id: "avatar",   label: "Avatar",       icon: CircleUserIcon,          description: "Images, fallbacks, sizes, stacks and lists" },
  { id: "dropdown", label: "DropdownMenu", icon: ChevronDownSquareIcon,   description: "User menu, radio group, checkboxes and sub-menus" },
  { id: "tabs",     label: "Tabs",         icon: GalleryHorizontalIcon,   description: "Basic tabs, badge counts and nested tabs" },
  { id: "sheet",    label: "Sheet",        icon: PanelRightIcon,          description: "All sides, form panel, filter and profile drawers" },
];

const demoItems: NavItem[] = [
  { id: "demo-auth",          label: "Authentication",    icon: LockIcon,           description: "Login, Register, Forgot Password, Verify Email" },
  { id: "demo-dashboard",     label: "Dashboard",         icon: LayoutDashboardIcon, description: "Overview stats, revenue chart, analytics" },
  { id: "demo-users",         label: "User Management",   icon: UsersIcon,          description: "User list with CRUD, sorting, bulk actions" },
  { id: "demo-org",           label: "Organization",      icon: BuildingIcon,       description: "Members, teams, roles and permissions matrix" },
  { id: "demo-product",       label: "Products",          icon: ShoppingBagIcon,    description: "Product list (grid/list), product detail" },
  { id: "demo-orders",        label: "Orders",            icon: ShoppingCartIcon,   description: "Order list, order detail and invoice" },
  { id: "demo-settings",      label: "Settings",          icon: SettingsIcon,       description: "Profile, account, notifications, security, API keys" },
  { id: "demo-notifications", label: "Notifications",     icon: BellIcon,           description: "Notification center and activity log timeline" },
  { id: "demo-files",         label: "File Manager",      icon: FolderIcon,         description: "File list, drag & drop upload, grid/list view" },
  { id: "demo-search",        label: "Search",            icon: SearchIcon,         description: "Global search with suggestions and tabbed results" },
];

const allPages = [tokenItem, ...componentItems, ...demoItems];

const showcaseMap: Record<PageId, React.ReactNode> = {
  tokens:               <DesignTokenShowcase />,
  button:               <ButtonShowcase />,
  card:                 <CardShowcase />,
  input:                <InputShowcase />,
  table:                <TableShowcase />,
  dialog:               <DialogShowcase />,
  badge:                <BadgeShowcase />,
  avatar:               <AvatarShowcase />,
  dropdown:             <DropdownShowcase />,
  tabs:                 <TabsShowcase />,
  sheet:                <SheetShowcase />,
  "demo-auth":          <AuthDemo />,
  "demo-dashboard":     <DashboardDemo />,
  "demo-users":         <UserManagementDemo />,
  "demo-org":           <OrganizationDemo />,
  "demo-product":       <ProductDemo />,
  "demo-orders":        <OrdersDemo />,
  "demo-settings":      <SettingsDemo />,
  "demo-notifications": <NotificationsDemo />,
  "demo-files":         <FileManagerDemo />,
  "demo-search":        <SearchDemo />,
};

/* ─────────────────────────────────────────────
   Shell
───────────────────────────────────────────── */
function Shell() {
  const [active, setActive] = useState<PageId>("demo-dashboard");
  const current = allPages.find(p => p.id === active)!;
  const isDemo = active.startsWith("demo-");

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#f7faff]">
        <Sidebar className="[&_[data-slot=sidebar-inner]]:bg-[#f7faff] [&_[data-slot=sidebar-inner]]:border-r-0 [&_[data-sidebar=rail]]:hidden">
          <SidebarHeader className="px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="bg-primary flex size-7 items-center justify-center rounded-md">
                <BarChart3Icon className="text-primary-foreground size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-none">Design System</p>
                <p className="text-muted-foreground text-xs">Component Explorer</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            {/* Tokens */}
            <SidebarGroup>
              <SidebarGroupLabel>Tokens</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive={active === "tokens"} onClick={() => setActive("tokens")}>
                      <PaletteIcon />Design Tokens
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Components */}
            <SidebarGroup>
              <SidebarGroupLabel>Components</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {componentItems.map(c => (
                    <SidebarMenuItem key={c.id}>
                      <SidebarMenuButton isActive={active === c.id} onClick={() => setActive(c.id)}>
                        <c.icon />{c.label}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Demo Apps */}
            <SidebarGroup>
              <SidebarGroupLabel>Demo Apps</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {demoItems.map(d => (
                    <SidebarMenuItem key={d.id}>
                      <SidebarMenuButton isActive={active === d.id} onClick={() => setActive(d.id)}>
                        <d.icon />{d.label}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        {/* Main column — light-blue gutter around a white rounded card (Admin template) */}
        <SidebarInset className="bg-[#f7faff] p-4">
          <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-[20px] border border-[rgba(29,73,166,0.1)] bg-white">
            {/* Topbar inside the card */}
            <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[rgba(29,73,166,0.1)] px-4">
              <div className="flex items-center gap-2">
                <SidebarTrigger />
                <current.icon className="text-muted-foreground size-4" />
                <h1 className="font-semibold">{current.label}</h1>
                <Badge variant={isDemo ? "default" : "secondary"} className="text-xs">
                  {isDemo ? "Demo" : active === "tokens" ? "6 categories" : `${componentItems.length} components`}
                </Badge>
              </div>
              <ThemeCustomizer />
            </header>

            {/* Description */}
            <div className="border-b border-[rgba(29,73,166,0.05)] bg-muted/40 px-6 py-2">
              <p className="text-muted-foreground text-sm">{current.description}</p>
            </div>

            {/* Content */}
            <main className="min-h-0 flex-1 overflow-auto p-6">
              {showcaseMap[active]}
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Shell />
    </ThemeProvider>
  );
}
