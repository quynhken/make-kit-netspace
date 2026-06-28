import {
  UserIcon, SettingsIcon, LogOutIcon, PlusIcon, CopyIcon,
  TrashIcon, PencilIcon, MoreHorizontalIcon, ChevronDownIcon,
  SunIcon, MoonIcon, MonitorIcon,
} from "lucide-react";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
  DropdownMenuGroup, DropdownMenuShortcut,
  DropdownMenuRadioGroup, DropdownMenuRadioItem,
  DropdownMenuCheckboxItem, DropdownMenuSub,
  DropdownMenuSubTrigger, DropdownMenuSubContent,
} from "../ui/dropdown-menu";
import { Badge } from "../ui/badge";
import { useState } from "react";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-xs uppercase tracking-widest">{title}</p>
      <div className="flex flex-wrap items-start gap-4">{children}</div>
    </div>
  );
}

export function DropdownShowcase() {
  const [theme, setTheme] = useState("system");
  const [showGrid, setShowGrid] = useState(true);
  const [showLabels, setShowLabels] = useState(false);

  return (
    <div className="flex flex-col gap-8">
      <Section title="User menu">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <Avatar className="size-6">
                <AvatarFallback className="text-xs">JD</AvatarFallback>
              </Avatar>
              Jane Doe
              <ChevronDownIcon className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="start">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem><UserIcon />Profile<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuItem><SettingsIcon />Settings<DropdownMenuShortcut>⌘S</DropdownMenuShortcut></DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive"><LogOutIcon />Log out<DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut></DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section title="Context / row actions">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon"><MoreHorizontalIcon /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem><PencilIcon />Edit</DropdownMenuItem>
            <DropdownMenuItem><CopyIcon />Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive"><TrashIcon />Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section title="Radio group (theme picker)">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              {theme === "light" ? <SunIcon /> : theme === "dark" ? <MoonIcon /> : <MonitorIcon />}
              {theme.charAt(0).toUpperCase() + theme.slice(1)}
              <ChevronDownIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Theme</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
              <DropdownMenuRadioItem value="light"><SunIcon />Light</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="dark"><MoonIcon />Dark</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="system"><MonitorIcon />System</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section title="Checkbox items (view options)">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">View options</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Display</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>Show grid</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={showLabels} onCheckedChange={setShowLabels}>Show labels</DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section title="With sub-menu">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button><PlusIcon />New item</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            <DropdownMenuItem>Page</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Component</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Button</DropdownMenuItem>
                <DropdownMenuItem>Card</DropdownMenuItem>
                <DropdownMenuItem>Dialog</DropdownMenuItem>
                <DropdownMenuItem>Table</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuItem>From template…</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>
    </div>
  );
}
