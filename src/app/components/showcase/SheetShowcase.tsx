import { PlusIcon, FilterIcon, UserIcon, SettingsIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import {
  Sheet, SheetTrigger, SheetContent,
  SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose,
} from "../ui/sheet";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-xs uppercase tracking-widest">{title}</p>
      <div className="flex flex-wrap gap-3">{children}</div>
    </div>
  );
}

export function SheetShowcase() {
  return (
    <div className="flex flex-col gap-8">
      <Section title="Sides">
        {(["right", "left", "top", "bottom"] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild>
              <Button variant="outline" className="capitalize">{side}</Button>
            </SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>{side.charAt(0).toUpperCase() + side.slice(1)} sheet</SheetTitle>
                <SheetDescription>This sheet slides in from the {side}.</SheetDescription>
              </SheetHeader>
              <div className="px-4 text-muted-foreground text-sm">
                Sheet content goes here. Use sheets for secondary actions, filters, or detail panels that don't need a full page.
              </div>
            </SheetContent>
          </Sheet>
        ))}
      </Section>

      <Section title="Create record form">
        <Sheet>
          <SheetTrigger asChild>
            <Button><PlusIcon />New User</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Create user</SheetTitle>
              <SheetDescription>Fill in the details below to invite a new team member.</SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-4 px-4 py-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="s-name">Full name</Label>
                <Input id="s-name" placeholder="Jane Doe" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="s-email">Email</Label>
                <Input id="s-email" type="email" placeholder="jane@acme.com" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Role</Label>
                <select className="border-input bg-background h-9 rounded-md border px-3 text-sm">
                  <option>Viewer</option>
                  <option>Editor</option>
                  <option>Admin</option>
                </select>
              </div>
            </div>
            <SheetFooter>
              <SheetClose asChild><Button variant="outline">Cancel</Button></SheetClose>
              <Button>Create user</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Section>

      <Section title="Filter panel">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline"><FilterIcon />Filters</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filter results</SheetTitle>
              <SheetDescription>Narrow down the list using the filters below.</SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-5 px-4 py-2">
              <div className="flex flex-col gap-2">
                <Label>Status</Label>
                <div className="flex flex-wrap gap-2">
                  {["Active", "Inactive", "Pending"].map((s) => (
                    <Badge key={s} variant="outline" className="cursor-pointer">{s}</Badge>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Role</Label>
                <div className="flex flex-wrap gap-2">
                  {["Admin", "Editor", "Viewer"].map((r) => (
                    <Badge key={r} variant="outline" className="cursor-pointer">{r}</Badge>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Search name</Label>
                <Input placeholder="Search…" />
              </div>
            </div>
            <SheetFooter>
              <SheetClose asChild><Button variant="outline">Clear filters</Button></SheetClose>
              <SheetClose asChild><Button>Apply</Button></SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Section>

      <Section title="Profile panel">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost"><UserIcon />View profile</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>User profile</SheetTitle>
              <SheetDescription>Viewing details for Alice Morgan.</SheetDescription>
            </SheetHeader>
            <div className="px-4 py-2 flex flex-col gap-4">
              {[
                ["Name", "Alice Morgan"],
                ["Email", "alice@acme.com"],
                ["Role", "Admin"],
                ["Status", "Active"],
                ["Joined", "Jan 12, 2024"],
              ].map(([key, val]) => (
                <div key={key} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{key}</span>
                  <span className="font-medium">{val}</span>
                </div>
              ))}
            </div>
            <SheetFooter>
              <SheetClose asChild><Button variant="outline">Close</Button></SheetClose>
              <Button><SettingsIcon />Edit</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Section>
    </div>
  );
}
