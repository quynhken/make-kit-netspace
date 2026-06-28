import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-xs uppercase tracking-widest">{title}</p>
      {children}
    </div>
  );
}

export function TabsShowcase() {
  return (
    <div className="flex flex-col gap-10">
      <Section title="Basic tabs">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle>Account</CardTitle>
                <CardDescription>Manage your account settings and preferences.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label>Display name</Label>
                  <Input defaultValue="Jane Doe" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Username</Label>
                  <Input defaultValue="@janedoe" />
                </div>
                <Button className="self-start">Save account</Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="password">
            <Card>
              <CardHeader>
                <CardTitle>Password</CardTitle>
                <CardDescription>Change your password here. You'll be logged out after saving.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label>Current password</Label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>New password</Label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <Button className="self-start">Change password</Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Configure how you receive notifications.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {["Email digests", "Push notifications", "Slack alerts", "Weekly reports"].map((n) => (
                  <div key={n} className="flex items-center justify-between">
                    <span className="text-sm">{n}</span>
                    <Badge variant="outline">Enabled</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Tab with badge counts">
        <Tabs defaultValue="open">
          <TabsList>
            <TabsTrigger value="open">Open <Badge className="ml-1 px-1.5 text-[11px]">12</Badge></TabsTrigger>
            <TabsTrigger value="closed">Closed <Badge variant="secondary" className="ml-1 px-1.5 text-[11px]">84</Badge></TabsTrigger>
            <TabsTrigger value="draft">Draft <Badge variant="outline" className="ml-1 px-1.5 text-[11px]">3</Badge></TabsTrigger>
          </TabsList>
          <TabsContent value="open">
            <Card><CardContent className="pt-6 text-muted-foreground text-sm">Showing 12 open items.</CardContent></Card>
          </TabsContent>
          <TabsContent value="closed">
            <Card><CardContent className="pt-6 text-muted-foreground text-sm">Showing 84 closed items.</CardContent></Card>
          </TabsContent>
          <TabsContent value="draft">
            <Card><CardContent className="pt-6 text-muted-foreground text-sm">Showing 3 draft items.</CardContent></Card>
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Nested tabs">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Card>
              <CardContent className="pt-6">
                <Tabs defaultValue="daily">
                  <TabsList>
                    <TabsTrigger value="daily">Daily</TabsTrigger>
                    <TabsTrigger value="weekly">Weekly</TabsTrigger>
                    <TabsTrigger value="monthly">Monthly</TabsTrigger>
                  </TabsList>
                  <TabsContent value="daily"><p className="text-muted-foreground mt-3 text-sm">Daily overview content.</p></TabsContent>
                  <TabsContent value="weekly"><p className="text-muted-foreground mt-3 text-sm">Weekly overview content.</p></TabsContent>
                  <TabsContent value="monthly"><p className="text-muted-foreground mt-3 text-sm">Monthly overview content.</p></TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="analytics">
            <Card><CardContent className="pt-6 text-muted-foreground text-sm">Analytics panel.</CardContent></Card>
          </TabsContent>
        </Tabs>
      </Section>
    </div>
  );
}
