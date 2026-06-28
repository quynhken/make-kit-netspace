# Component Catalog — @make-kits/shadcn-ds

All components are shadcn/ui primitives built on Radix UI + Tailwind CSS v4.
Import from the kit's component path. Never recreate these from scratch.

---

## Button

```tsx
import { Button } from "@make-kits/shadcn-ds/button";
```

| Prop | Values | Default |
|------|--------|---------|
| `variant` | `default` `secondary` `outline` `ghost` `link` `destructive` | `default` |
| `size` | `default` `sm` `lg` `icon` | `default` |
| `disabled` | boolean | — |
| `asChild` | boolean — renders as child element via Slot | `false` |

```tsx
<Button>Primary</Button>
<Button variant="outline">Outline</Button>
<Button variant="destructive" size="sm"><TrashIcon /> Delete</Button>
<Button size="icon"><PlusIcon /></Button>
<Button disabled>Disabled</Button>
```

---

## Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription,
         CardContent, CardFooter, CardAction } from "@make-kits/shadcn-ds/card";
```

- `Card` — container (`bg-card`, `rounded-xl`, `border`)
- `CardHeader` — uses CSS grid; `CardAction` slots to the right automatically
- `CardAction` — right-aligned slot inside `CardHeader`
- `CardContent` — body padding
- `CardFooter` — footer row

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
    <CardAction><Button size="sm">Action</Button></CardAction>
  </CardHeader>
  <CardContent>Content goes here.</CardContent>
  <CardFooter className="justify-end gap-2">
    <Button variant="outline">Cancel</Button>
    <Button>Save</Button>
  </CardFooter>
</Card>
```

---

## Input

```tsx
import { Input } from "@make-kits/shadcn-ds/input";
```

Standard `<input>` wrapper — supports all native types and states.

```tsx
<Input placeholder="Email" type="email" />
<Input disabled value="Read only" />
<Input aria-invalid placeholder="Error state" />
```

Always pair with `Label` from `@make-kits/shadcn-ds/label`.

---

## Label

```tsx
import { Label } from "@make-kits/shadcn-ds/label";

<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />
```

---

## Select

```tsx
import { Select, SelectTrigger, SelectValue,
         SelectContent, SelectItem } from "@make-kits/shadcn-ds/select";

<Select value={val} onValueChange={setVal}>
  <SelectTrigger><SelectValue placeholder="Choose…" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="a">Option A</SelectItem>
    <SelectItem value="b">Option B</SelectItem>
  </SelectContent>
</Select>
```

---

## Textarea

```tsx
import { Textarea } from "@make-kits/shadcn-ds/textarea";

<Textarea placeholder="Enter description…" rows={4} />
```

---

## Checkbox

```tsx
import { Checkbox } from "@make-kits/shadcn-ds/checkbox";

<div className="flex items-center gap-2">
  <Checkbox id="agree" checked={checked} onCheckedChange={setChecked} />
  <Label htmlFor="agree">I agree</Label>
</div>
```

---

## Switch

```tsx
import { Switch } from "@make-kits/shadcn-ds/switch";

<Switch checked={on} onCheckedChange={setOn} />
```

---

## Table

```tsx
import { Table, TableHeader, TableBody, TableFooter,
         TableRow, TableHead, TableCell, TableCaption } from "@make-kits/shadcn-ds/table";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Alice</TableCell>
      <TableCell><Badge>Active</Badge></TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

## Badge

```tsx
import { Badge } from "@make-kits/shadcn-ds/badge";
```

| Prop | Values |
|------|--------|
| `variant` | `default` `secondary` `outline` `destructive` |

```tsx
<Badge>Active</Badge>
<Badge variant="outline">Pending</Badge>
<Badge variant="destructive">Failed</Badge>
```

---

## Avatar

```tsx
import { Avatar, AvatarImage, AvatarFallback } from "@make-kits/shadcn-ds/avatar";

<Avatar>
  <AvatarImage src="/photo.jpg" alt="Alice" />
  <AvatarFallback>AM</AvatarFallback>
</Avatar>
```

Resize with `className="size-8"` (sm) / `size-10` (default) / `size-14` (lg).

---

## Dialog

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader,
         DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@make-kits/shadcn-ds/dialog";

<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm</DialogTitle>
      <DialogDescription>Are you sure?</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
      <Button>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

---

## Sheet

```tsx
import { Sheet, SheetTrigger, SheetContent, SheetHeader,
         SheetTitle, SheetDescription, SheetFooter, SheetClose } from "@make-kits/shadcn-ds/sheet";
```

Accepts `side="right" | "left" | "top" | "bottom"` (default `"right"`).

```tsx
<Sheet>
  <SheetTrigger asChild><Button>Open Panel</Button></SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Details</SheetTitle>
    </SheetHeader>
    {/* content */}
    <SheetFooter>
      <SheetClose asChild><Button variant="outline">Close</Button></SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

---

## Tabs

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@make-kits/shadcn-ds/tabs";

<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="details">Details</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="details">…</TabsContent>
</Tabs>
```

---

## DropdownMenu

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
         DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel,
         DropdownMenuCheckboxItem, DropdownMenuRadioGroup,
         DropdownMenuRadioItem, DropdownMenuSub,
         DropdownMenuSubTrigger, DropdownMenuSubContent } from "@make-kits/shadcn-ds/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontalIcon /></Button></DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

---

## Alert

```tsx
import { Alert, AlertTitle, AlertDescription } from "@make-kits/shadcn-ds/alert";

<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong.</AlertDescription>
</Alert>
```

---

## Sidebar

Full collapsible app sidebar. See **layout.md** for usage.

```tsx
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent,
         SidebarGroup, SidebarGroupLabel, SidebarGroupContent,
         SidebarMenu, SidebarMenuItem, SidebarMenuButton,
         SidebarInset, SidebarTrigger } from "@make-kits/shadcn-ds/sidebar";
```

---

## Other available components

| Component | Import |
|-----------|--------|
| Accordion | `@make-kits/shadcn-ds/accordion` |
| Breadcrumb | `@make-kits/shadcn-ds/breadcrumb` |
| Calendar | `@make-kits/shadcn-ds/calendar` |
| Pagination | `@make-kits/shadcn-ds/pagination` |
| Progress | `@make-kits/shadcn-ds/progress` |
| Separator | `@make-kits/shadcn-ds/separator` |
| Skeleton | `@make-kits/shadcn-ds/skeleton` |
| Slider | `@make-kits/shadcn-ds/slider` |
| Toast (Sonner) | `@make-kits/shadcn-ds/sonner` |
| Tooltip | `@make-kits/shadcn-ds/tooltip` |
