import React, { useState } from "react";
import { PlusIcon, MoreHorizontalIcon, ShieldIcon, UsersIcon, CheckIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

const members = [
  { name: "Alice Morgan", email: "alice@acme.com",  role: "Owner",  team: "Product",     status: "Active",   initials: "AM" },
  { name: "Bob Kelley",   email: "bob@acme.com",    role: "Admin",  team: "Engineering", status: "Active",   initials: "BK" },
  { name: "Carol Chen",   email: "carol@acme.com",  role: "Member", team: "Design",      status: "Active",   initials: "CC" },
  { name: "David Park",   email: "david@acme.com",  role: "Member", team: "Engineering", status: "Pending",  initials: "DP" },
  { name: "Eva Santos",   email: "eva@acme.com",    role: "Member", team: "Marketing",   status: "Active",   initials: "ES" },
  { name: "Frank Liu",    email: "frank@acme.com",  role: "Admin",  team: "Product",     status: "Active",   initials: "FL" },
];

const teams = [
  { name: "Product",     members: 3, lead: "Alice Morgan", color: "bg-primary" },
  { name: "Engineering", members: 8, lead: "Bob Kelley",   color: "bg-primary/70" },
  { name: "Design",      members: 4, lead: "Carol Chen",   color: "bg-primary/40" },
  { name: "Marketing",   members: 5, lead: "Eva Santos",   color: "bg-muted" },
];

const roles = [
  { name: "Owner",  description: "Full access to all resources and billing",   members: 1,  color: "default" as const },
  { name: "Admin",  description: "Manage team members, settings and projects", members: 2,  color: "secondary" as const },
  { name: "Member", description: "Access assigned projects and resources",     members: 18, color: "outline" as const },
  { name: "Viewer", description: "Read-only access to shared content",         members: 5,  color: "outline" as const },
];

const permissions = [
  { section: "Users",    items: ["View users", "Invite users", "Edit users", "Delete users"] },
  { section: "Projects", items: ["View projects", "Create projects", "Edit projects", "Delete projects"] },
  { section: "Billing",  items: ["View billing", "Manage billing", "Export invoices"] },
  { section: "Settings", items: ["View settings", "Edit settings", "Manage integrations"] },
];

const permMatrix: Record<string, Record<string, boolean>> = {
  "View users":          { Owner: true,  Admin: true,  Member: true,  Viewer: true  },
  "Invite users":        { Owner: true,  Admin: true,  Member: false, Viewer: false },
  "Edit users":          { Owner: true,  Admin: true,  Member: false, Viewer: false },
  "Delete users":        { Owner: true,  Admin: false, Member: false, Viewer: false },
  "View projects":       { Owner: true,  Admin: true,  Member: true,  Viewer: true  },
  "Create projects":     { Owner: true,  Admin: true,  Member: true,  Viewer: false },
  "Edit projects":       { Owner: true,  Admin: true,  Member: true,  Viewer: false },
  "Delete projects":     { Owner: true,  Admin: true,  Member: false, Viewer: false },
  "View billing":        { Owner: true,  Admin: true,  Member: false, Viewer: false },
  "Manage billing":      { Owner: true,  Admin: false, Member: false, Viewer: false },
  "Export invoices":     { Owner: true,  Admin: true,  Member: false, Viewer: false },
  "View settings":       { Owner: true,  Admin: true,  Member: true,  Viewer: true  },
  "Edit settings":       { Owner: true,  Admin: true,  Member: false, Viewer: false },
  "Manage integrations": { Owner: true,  Admin: true,  Member: false, Viewer: false },
};

function MembersTab() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <Input placeholder="Search members…" className="max-w-xs" />
        <Dialog>
          <DialogTrigger asChild><Button size="sm"><PlusIcon />Invite member</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Invite team member</DialogTitle><DialogDescription>Send an invitation email to join your workspace.</DialogDescription></DialogHeader>
            <div className="flex flex-col gap-3 py-2">
              <div className="flex flex-col gap-1.5"><Label>Email</Label><Input type="email" placeholder="colleague@company.com" /></div>
              <div className="flex flex-col gap-1.5">
                <Label>Role</Label>
                <Select><SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
                  <SelectContent><SelectItem value="admin">Admin</SelectItem><SelectItem value="member">Member</SelectItem><SelectItem value="viewer">Viewer</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Team</Label>
                <Select><SelectTrigger><SelectValue placeholder="Assign to team" /></SelectTrigger>
                  <SelectContent>{teams.map(t => <SelectItem key={t.name} value={t.name.toLowerCase()}>{t.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button>Send invitation</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader><TableRow>
            <TableHead>Member</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Team</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-10" />
          </TableRow></TableHeader>
          <TableBody>
            {members.map(m => (
              <TableRow key={m.email}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="size-8"><AvatarFallback className="text-xs">{m.initials}</AvatarFallback></Avatar>
                    <div><p className="text-sm font-medium">{m.name}</p><p className="text-muted-foreground text-xs">{m.email}</p></div>
                  </div>
                </TableCell>
                <TableCell><Badge variant={m.role === "Owner" ? "default" : m.role === "Admin" ? "secondary" : "outline"}>{m.role}</Badge></TableCell>
                <TableCell className="text-muted-foreground text-sm">{m.team}</TableCell>
                <TableCell><Badge variant={m.status === "Active" ? "default" : "outline"}>{m.status}</Badge></TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /></Button></DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit role</DropdownMenuItem>
                      <DropdownMenuItem>Move team</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">Remove</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function TeamsTab() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {teams.map(t => (
        <Card key={t.name}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className={`size-10 rounded-lg ${t.color} flex items-center justify-center`}>
                <UsersIcon className="size-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle>{t.name}</CardTitle>
                <CardDescription>{t.members} members · Led by {t.lead}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex -space-x-2">
              {members.filter(m => m.team === t.name).map(m => (
                <Avatar key={m.email} className="size-7 ring-2 ring-card">
                  <AvatarFallback className="text-xs">{m.initials}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </CardContent>
          <CardFooter className="gap-2">
            <Button variant="outline" size="sm">Manage</Button>
            <Button variant="ghost" size="sm">Add member</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

function RolesTab() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {roles.map(r => (
        <Card key={r.name}>
          <CardContent className="pt-5 flex items-start gap-3">
            <div className="bg-muted flex size-9 items-center justify-center rounded-md shrink-0">
              <ShieldIcon className="size-4 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-medium">{r.name}</p>
                <Badge variant={r.color} className="text-xs">{r.members}</Badge>
              </div>
              <p className="text-muted-foreground text-xs">{r.description}</p>
            </div>
            <Button variant="ghost" size="sm">Edit</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function PermissionsTab() {
  const roleNames = ["Owner", "Admin", "Member", "Viewer"];
  return (
    <div className="rounded-lg border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-52">Permission</TableHead>
            {roleNames.map(r => <TableHead key={r} className="text-center">{r}</TableHead>)}
          </TableRow>
        </TableHeader>
        <TableBody>
          {permissions.map(section => (
            <React.Fragment key={section.section}>
              <TableRow className="bg-muted/40">
                <TableCell colSpan={5} className="py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {section.section}
                </TableCell>
              </TableRow>
              {section.items.map(item => (
                <TableRow key={item}>
                  <TableCell className="text-sm">{item}</TableCell>
                  {roleNames.map(role => (
                    <TableCell key={role} className="text-center">
                      {permMatrix[item]?.[role]
                        ? <CheckIcon className="size-4 mx-auto text-primary" />
                        : <span className="text-muted-foreground text-lg">–</span>
                      }
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </React.Fragment>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export function OrganizationDemo() {
  return (
    <Tabs defaultValue="members">
      <TabsList>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="teams">Teams</TabsTrigger>
        <TabsTrigger value="roles">Roles</TabsTrigger>
        <TabsTrigger value="permissions">Permissions</TabsTrigger>
      </TabsList>
      <TabsContent value="members"     className="mt-6"><MembersTab /></TabsContent>
      <TabsContent value="teams"       className="mt-6"><TeamsTab /></TabsContent>
      <TabsContent value="roles"       className="mt-6"><RolesTab /></TabsContent>
      <TabsContent value="permissions" className="mt-6"><PermissionsTab /></TabsContent>
    </Tabs>
  );
}
