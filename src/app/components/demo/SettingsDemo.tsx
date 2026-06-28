import { useState } from "react";
import { PlusIcon, CopyIcon, TrashIcon, EyeIcon, ShieldIcon, BellIcon, PaletteIcon, UserIcon, KeyIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Textarea } from "../ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "../ui/dialog";

function ProfileTab() {
  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <Card>
        <CardHeader><CardTitle>Public profile</CardTitle><CardDescription>This information will be visible to other team members.</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="size-16"><AvatarFallback className="text-xl">JD</AvatarFallback></Avatar>
            <div className="flex flex-col gap-1">
              <Button variant="outline" size="sm">Change avatar</Button>
              <p className="text-muted-foreground text-xs">JPG, PNG or GIF. Max 2MB.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5"><Label>First name</Label><Input defaultValue="Jane" /></div>
            <div className="flex flex-col gap-1.5"><Label>Last name</Label><Input defaultValue="Doe" /></div>
          </div>
          <div className="flex flex-col gap-1.5"><Label>Email</Label><Input type="email" defaultValue="jane@acme.com" /></div>
          <div className="flex flex-col gap-1.5"><Label>Username</Label><Input defaultValue="@janedoe" /></div>
          <div className="flex flex-col gap-1.5">
            <Label>Bio</Label>
            <Textarea placeholder="Tell your team about yourself…" defaultValue="Product designer and design system enthusiast. Building things at Acme." rows={3} />
          </div>
        </CardContent>
        <CardFooter><Button>Save profile</Button></CardFooter>
      </Card>
    </div>
  );
}

function AccountTab() {
  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <Card>
        <CardHeader><CardTitle>Account</CardTitle><CardDescription>Manage your login credentials and account preferences.</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5"><Label>Display name</Label><Input defaultValue="Jane Doe" /></div>
          <div className="flex flex-col gap-1.5">
            <Label>Language</Label>
            <Select defaultValue="en">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="vi">Tiếng Việt</SelectItem>
                <SelectItem value="ja">日本語</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Timezone</Label>
            <Select defaultValue="utc7">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="utc7">Asia/Ho_Chi_Minh (UTC+7)</SelectItem>
                <SelectItem value="utc8">Asia/Singapore (UTC+8)</SelectItem>
                <SelectItem value="utc0">UTC</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter><Button>Save changes</Button></CardFooter>
      </Card>

      <Card className="border-destructive/50">
        <CardHeader><CardTitle className="text-destructive">Danger Zone</CardTitle><CardDescription>Irreversible actions for your account.</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Export data</p><p className="text-muted-foreground text-xs">Download all your data as a zip archive.</p></div>
            <Button variant="outline" size="sm">Export</Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium text-destructive">Delete account</p><p className="text-muted-foreground text-xs">Permanently delete your account and all data.</p></div>
            <Button variant="destructive" size="sm"><TrashIcon />Delete</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function NotificationsTab() {
  const groups = [
    {
      title: "Activity",
      items: [
        { id: "n1", label: "Someone mentions you",          email: true,  push: true  },
        { id: "n2", label: "New comment on your post",      email: true,  push: false },
        { id: "n3", label: "Reply to your comment",         email: false, push: true  },
      ],
    },
    {
      title: "Account",
      items: [
        { id: "n4", label: "New login from unknown device", email: true,  push: true  },
        { id: "n5", label: "Password changed",              email: true,  push: true  },
        { id: "n6", label: "Weekly digest",                 email: true,  push: false },
      ],
    },
    {
      title: "Orders",
      items: [
        { id: "n7", label: "Order confirmed",               email: true,  push: true  },
        { id: "n8", label: "Order shipped",                 email: true,  push: true  },
        { id: "n9", label: "Order cancelled",               email: true,  push: false },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <Card>
        <CardHeader><CardTitle>Notification preferences</CardTitle><CardDescription>Choose how and when you receive notifications.</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="grid grid-cols-3 gap-2 text-sm font-medium">
            <span />
            <span className="text-center text-muted-foreground">Email</span>
            <span className="text-center text-muted-foreground">Push</span>
          </div>
          {groups.map(g => (
            <div key={g.title} className="flex flex-col gap-2">
              <p className="text-muted-foreground text-xs uppercase tracking-widest">{g.title}</p>
              {g.items.map(item => (
                <div key={item.id} className="grid grid-cols-3 items-center gap-2">
                  <Label htmlFor={item.id + "-e"} className="text-sm font-normal">{item.label}</Label>
                  <div className="flex justify-center">
                    <Checkbox id={item.id + "-e"} defaultChecked={item.email} />
                  </div>
                  <div className="flex justify-center">
                    <Checkbox id={item.id + "-p"} defaultChecked={item.push} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </CardContent>
        <CardFooter><Button>Save preferences</Button></CardFooter>
      </Card>
    </div>
  );
}

function AppearanceTab() {
  const [darkMode, setDarkMode] = useState(false);
  const [density, setDensity] = useState("comfortable");

  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <Card>
        <CardHeader><CardTitle>Appearance</CardTitle><CardDescription>Customize the look and feel of the interface.</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Dark mode</p>
              <p className="text-muted-foreground text-xs">Switch between light and dark themes.</p>
            </div>
            <Switch checked={darkMode} onCheckedChange={setDarkMode} />
          </div>
          <Separator />
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium">Display density</p>
            <div className="flex gap-2">
              {["compact", "comfortable", "spacious"].map(d => (
                <button
                  key={d}
                  onClick={() => setDensity(d)}
                  className={`flex-1 rounded-md border py-2 text-sm capitalize transition-colors ${density === d ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-muted-foreground"}`}
                >{d}</button>
              ))}
            </div>
          </div>
          <Separator />
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium">Font size</p>
            <Select defaultValue="base">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="sm">Small (14px)</SelectItem>
                <SelectItem value="base">Default (16px)</SelectItem>
                <SelectItem value="lg">Large (18px)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter><Button>Save appearance</Button></CardFooter>
      </Card>
    </div>
  );
}

function SecurityTab() {
  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <Card>
        <CardHeader><CardTitle>Password</CardTitle><CardDescription>Change your password regularly to keep your account secure.</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5"><Label>Current password</Label><Input type="password" placeholder="••••••••" /></div>
          <div className="flex flex-col gap-1.5"><Label>New password</Label><Input type="password" placeholder="Min. 8 characters" /></div>
          <div className="flex flex-col gap-1.5"><Label>Confirm new password</Label><Input type="password" placeholder="Repeat new password" /></div>
        </CardContent>
        <CardFooter><Button>Update password</Button></CardFooter>
      </Card>

      <Card>
        <CardHeader><CardTitle>Two-factor authentication</CardTitle><CardDescription>Add an extra layer of security to your account.</CardDescription></CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-muted flex size-10 items-center justify-center rounded-md"><ShieldIcon className="size-5" /></div>
            <div>
              <p className="text-sm font-medium">Authenticator app</p>
              <p className="text-muted-foreground text-xs">Use an authenticator app to generate one-time codes.</p>
            </div>
          </div>
          <Badge variant="outline">Not enabled</Badge>
        </CardContent>
        <CardFooter><Button variant="outline">Enable 2FA</Button></CardFooter>
      </Card>

      <Card>
        <CardHeader><CardTitle>Active sessions</CardTitle><CardDescription>Manage devices currently signed in to your account.</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-3">
          {[
            { device: "MacBook Pro — Chrome", location: "Ho Chi Minh City, VN", current: true, time: "Now" },
            { device: "iPhone 15 — Safari",   location: "Ho Chi Minh City, VN", current: false, time: "2h ago" },
            { device: "Windows PC — Edge",     location: "Hanoi, VN",            current: false, time: "3 days ago" },
          ].map((s, i) => (
            <div key={i} className="flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{s.device}</p>
                  {s.current && <Badge variant="default" className="text-xs">Current</Badge>}
                </div>
                <p className="text-muted-foreground text-xs">{s.location} · {s.time}</p>
              </div>
              {!s.current && <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Revoke</Button>}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function ApiKeysTab() {
  const [keys] = useState([
    { name: "Production key",   prefix: "sk-live-4xK2…",   created: "Jan 15, 2026", last: "2 min ago",   scopes: ["read", "write"] },
    { name: "Development key",  prefix: "sk-test-7mN9…",   created: "Mar 3, 2026",  last: "1 hr ago",    scopes: ["read"] },
    { name: "Webhook secret",   prefix: "whsec-3pQ1…",     created: "May 20, 2026", last: "Never",       scopes: ["webhook"] },
  ]);

  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">{keys.length} active keys</p>
        <Dialog>
          <DialogTrigger asChild><Button size="sm"><PlusIcon />New API key</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Create API key</DialogTitle><DialogDescription>Give this key a name and set its permissions.</DialogDescription></DialogHeader>
            <div className="flex flex-col gap-3 py-2">
              <div className="flex flex-col gap-1.5"><Label>Key name</Label><Input placeholder="e.g. Production server" /></div>
              <div className="flex flex-col gap-1.5">
                <Label>Permissions</Label>
                {["Read", "Write", "Delete", "Webhooks"].map(p => (
                  <div key={p} className="flex items-center gap-2">
                    <Checkbox id={`perm-${p}`} defaultChecked={p === "Read"} />
                    <Label htmlFor={`perm-${p}`} className="text-sm font-normal">{p}</Label>
                  </div>
                ))}
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button>Generate key</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col gap-3">
        {keys.map((k, i) => (
          <Card key={i}>
            <CardContent className="pt-4 pb-4 flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <KeyIcon className="text-muted-foreground size-4" />
                  <span className="text-sm font-medium">{k.name}</span>
                  {k.scopes.map(s => <Badge key={s} variant="outline" className="text-xs">{s}</Badge>)}
                </div>
                <code className="text-muted-foreground text-xs">{k.prefix}</code>
                <p className="text-muted-foreground text-xs">Created {k.created} · Last used {k.last}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Button variant="ghost" size="icon" className="size-8"><CopyIcon /></Button>
                <Button variant="ghost" size="icon" className="size-8 text-destructive hover:text-destructive"><TrashIcon /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function SettingsDemo() {
  return (
    <Tabs defaultValue="profile" orientation="vertical" className="flex gap-6">
      <TabsList className="h-auto flex-col w-44 shrink-0 items-stretch gap-0.5 bg-transparent p-0">
        {[
          { value: "profile",       label: "Profile",       icon: UserIcon },
          { value: "account",       label: "Account",       icon: UserIcon },
          { value: "notifications", label: "Notifications", icon: BellIcon },
          { value: "appearance",    label: "Appearance",    icon: PaletteIcon },
          { value: "security",      label: "Security",      icon: ShieldIcon },
          { value: "apikeys",       label: "API Keys",      icon: KeyIcon },
        ].map(t => (
          <TabsTrigger key={t.value} value={t.value} className="justify-start gap-2 data-[state=active]:bg-muted rounded-lg px-3 py-2">
            <t.icon className="size-4" />{t.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="flex-1 min-w-0">
        <TabsContent value="profile"       className="mt-0"><ProfileTab /></TabsContent>
        <TabsContent value="account"       className="mt-0"><AccountTab /></TabsContent>
        <TabsContent value="notifications" className="mt-0"><NotificationsTab /></TabsContent>
        <TabsContent value="appearance"    className="mt-0"><AppearanceTab /></TabsContent>
        <TabsContent value="security"      className="mt-0"><SecurityTab /></TabsContent>
        <TabsContent value="apikeys"       className="mt-0"><ApiKeysTab /></TabsContent>
      </div>
    </Tabs>
  );
}
