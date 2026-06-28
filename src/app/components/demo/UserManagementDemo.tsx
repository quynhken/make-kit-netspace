import { useState } from "react";
import {
  SearchIcon, PlusIcon, MoreHorizontalIcon, PencilIcon,
  TrashIcon, FilterIcon, ChevronUpIcon, ChevronDownIcon, UserIcon,
} from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";

type User = { id: number; name: string; email: string; role: string; status: "Active"|"Inactive"|"Pending"; joined: string };

const USERS: User[] = [
  { id: 1, name: "Alice Morgan", email: "alice@acme.com",  role: "Admin",  status: "Active",   joined: "Jan 12, 2024" },
  { id: 2, name: "Bob Kelley",   email: "bob@acme.com",    role: "Editor", status: "Active",   joined: "Feb 3, 2024" },
  { id: 3, name: "Carol Chen",   email: "carol@acme.com",  role: "Viewer", status: "Inactive", joined: "Mar 18, 2024" },
  { id: 4, name: "David Park",   email: "david@acme.com",  role: "Editor", status: "Pending",  joined: "Apr 2, 2024" },
  { id: 5, name: "Eva Santos",   email: "eva@acme.com",    role: "Viewer", status: "Active",   joined: "Apr 29, 2024" },
  { id: 6, name: "Frank Liu",    email: "frank@acme.com",  role: "Admin",  status: "Active",   joined: "May 10, 2024" },
];

const statusV: Record<string, "default"|"secondary"|"outline"|"destructive"> = { Active: "default", Inactive: "secondary", Pending: "outline" };
const initials = (n: string) => n.split(" ").map(p => p[0]).join("");

function UserListTab() {
  const [users, setUsers] = useState(USERS);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [sortCol, setSortCol] = useState<keyof User>("name");
  const [sortDir, setSortDir] = useState<"asc"|"desc">("asc");
  const [editUser, setEditUser] = useState<User | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "Viewer" });

  const filtered = users
    .filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.includes(search.toLowerCase()))
    .sort((a, b) => {
      const av = a[sortCol] as string, bv = b[sortCol] as string;
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  function toggleSort(col: keyof User) {
    if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortCol(col); setSortDir("asc"); }
  }
  function SortIcon({ col }: { col: keyof User }) {
    if (sortCol !== col) return null;
    return sortDir === "asc" ? <ChevronUpIcon className="size-3" /> : <ChevronDownIcon className="size-3" />;
  }

  function toggleSelect(id: number) {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }
  function toggleAll() {
    setSelected(prev => prev.length === filtered.length ? [] : filtered.map(u => u.id));
  }
  function deleteSelected() {
    setUsers(prev => prev.filter(u => !selected.includes(u.id)));
    setSelected([]);
  }
  function deleteUser(id: number) { setUsers(prev => prev.filter(u => u.id !== id)); }
  function saveEdit() {
    if (!editUser) return;
    setUsers(prev => prev.map(u => u.id === editUser.id ? editUser : u));
    setEditUser(null);
  }
  function createUser() {
    if (!newUser.name || !newUser.email) return;
    setUsers(prev => [...prev, { id: Date.now(), ...newUser, status: "Pending", joined: "Jun 27, 2026" }]);
    setNewUser({ name: "", email: "", role: "Viewer" });
    setCreateOpen(false);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="relative">
            <SearchIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input placeholder="Search users…" className="pl-9 w-64" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <Select>
            <SelectTrigger className="w-32">
              <FilterIcon className="size-4 mr-1" />
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All roles</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="editor">Editor</SelectItem>
              <SelectItem value="viewer">Viewer</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          {selected.length > 0 && (
            <Button variant="destructive" size="sm" onClick={deleteSelected}>
              <TrashIcon /> Delete {selected.length}
            </Button>
          )}
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button size="sm"><PlusIcon />Add user</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create user</DialogTitle>
                <DialogDescription>Invite a new team member to your workspace.</DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-3 py-2">
                <div className="flex flex-col gap-1.5">
                  <Label>Full name</Label>
                  <Input placeholder="Jane Doe" value={newUser.name} onChange={e => setNewUser(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Email</Label>
                  <Input type="email" placeholder="jane@acme.com" value={newUser.email} onChange={e => setNewUser(p => ({ ...p, email: e.target.value }))} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Role</Label>
                  <Select value={newUser.role} onValueChange={v => setNewUser(p => ({ ...p, role: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Editor">Editor</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button onClick={createUser}>Create user</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox checked={selected.length === filtered.length && filtered.length > 0} onCheckedChange={toggleAll} />
              </TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("name")}>
                <div className="flex items-center gap-1">Name <SortIcon col="name" /></div>
              </TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("role")}>
                <div className="flex items-center gap-1">Role <SortIcon col="role" /></div>
              </TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("status")}>
                <div className="flex items-center gap-1">Status <SortIcon col="status" /></div>
              </TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="py-12 text-center text-muted-foreground">No users found.</TableCell></TableRow>
            ) : filtered.map(user => (
              <TableRow key={user.id} data-state={selected.includes(user.id) ? "selected" : undefined}>
                <TableCell><Checkbox checked={selected.includes(user.id)} onCheckedChange={() => toggleSelect(user.id)} /></TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="size-8"><AvatarFallback className="text-xs">{initials(user.name)}</AvatarFallback></Avatar>
                    <div>
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-muted-foreground text-xs">{user.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">{user.role}</TableCell>
                <TableCell><Badge variant={statusV[user.status]}>{user.status}</Badge></TableCell>
                <TableCell className="text-muted-foreground text-sm">{user.joined}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setEditUser({ ...user })}><PencilIcon />Edit</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive" onClick={() => deleteUser(user.id)}><TrashIcon />Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination row */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Showing {filtered.length} of {users.length} users</span>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">1</Button>
          <Button variant="outline" size="sm">2</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>

      {/* Edit dialog */}
      <Dialog open={!!editUser} onOpenChange={o => !o && setEditUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit user</DialogTitle>
            <DialogDescription>Update the user's information and save changes.</DialogDescription>
          </DialogHeader>
          {editUser && (
            <div className="flex flex-col gap-3 py-2">
              <div className="flex flex-col gap-1.5">
                <Label>Name</Label>
                <Input value={editUser.name} onChange={e => setEditUser(p => p && ({ ...p, name: e.target.value }))} />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Email</Label>
                <Input type="email" value={editUser.email} onChange={e => setEditUser(p => p && ({ ...p, email: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <Label>Role</Label>
                  <Select value={editUser.role} onValueChange={v => setEditUser(p => p && ({ ...p, role: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Editor">Editor</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Status</Label>
                  <Select value={editUser.status} onValueChange={v => setEditUser(p => p && ({ ...p, status: v as User["status"] }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button onClick={saveEdit}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function UserDetailTab() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card>
        <CardContent className="pt-6 flex flex-col items-center gap-3 text-center">
          <Avatar className="size-20">
            <AvatarFallback className="text-2xl">AM</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">Alice Morgan</p>
            <p className="text-muted-foreground text-sm">alice@acme.com</p>
          </div>
          <Badge>Admin</Badge>
          <Separator className="w-full" />
          <div className="grid grid-cols-3 w-full gap-2 text-center">
            {[["48", "Projects"], ["12k", "Commits"], ["4.8", "Rating"]].map(([v, l]) => (
              <div key={l}><p className="font-semibold">{v}</p><p className="text-muted-foreground text-xs">{l}</p></div>
            ))}
          </div>
          <div className="flex w-full gap-2">
            <Button className="flex-1" size="sm"><PencilIcon />Edit</Button>
            <Button variant="outline" size="sm" className="flex-1"><UserIcon />View</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader><CardTitle>Profile Details</CardTitle></CardHeader>
        <CardContent className="flex flex-col gap-3">
          {[
            ["Full Name",   "Alice Morgan"],
            ["Email",       "alice@acme.com"],
            ["Phone",       "+1 (555) 012-3456"],
            ["Role",        "Administrator"],
            ["Department",  "Product & Design"],
            ["Location",    "San Francisco, CA"],
            ["Joined",      "January 12, 2024"],
            ["Last active", "2 minutes ago"],
          ].map(([label, value]) => (
            <div key={label} className="flex gap-4">
              <span className="text-muted-foreground w-32 shrink-0 text-sm">{label}</span>
              <span className="text-sm font-medium">{value}</span>
            </div>
          ))}
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button variant="destructive" size="sm"><TrashIcon />Deactivate account</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export function UserManagementDemo() {
  return (
    <Tabs defaultValue="list">
      <TabsList>
        <TabsTrigger value="list">User List</TabsTrigger>
        <TabsTrigger value="detail">User Detail</TabsTrigger>
      </TabsList>
      <TabsContent value="list" className="mt-6"><UserListTab /></TabsContent>
      <TabsContent value="detail" className="mt-6"><UserDetailTab /></TabsContent>
    </Tabs>
  );
}
