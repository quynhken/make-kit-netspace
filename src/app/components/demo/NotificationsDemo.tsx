import { BellIcon, CheckCheckIcon, TrashIcon, FilterIcon, UserPlusIcon, ShoppingCartIcon, ShieldIcon, MessageSquareIcon, AlertCircleIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardAction } from "../ui/card";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

type Notif = { id: number; type: string; title: string; body: string; time: string; read: boolean; initials?: string };

const notifications: Notif[] = [
  { id: 1, type: "user",    title: "New team member",        body: "Eva Santos has joined your workspace.",            time: "2 min ago",  read: false, initials: "ES" },
  { id: 2, type: "order",   title: "Order #ORD-8821 paid",   body: "Alice Morgan's Pro Plan payment was confirmed.",    time: "18 min ago", read: false, initials: "AM" },
  { id: 3, type: "alert",   title: "High memory usage",      body: "Server us-east-1 reached 92% memory utilization.", time: "1 hr ago",   read: false },
  { id: 4, type: "message", title: "New comment on #39",     body: "Bob Kelley replied to your support ticket.",       time: "3 hr ago",   read: true,  initials: "BK" },
  { id: 5, type: "user",    title: "Role changed",           body: "Your role has been updated to Admin.",             time: "5 hr ago",   read: true },
  { id: 6, type: "order",   title: "Order #ORD-8818 refund", body: "Refund of $299 has been processed.",               time: "Yesterday",  read: true,  initials: "ES" },
  { id: 7, type: "alert",   title: "Backup completed",       body: "Daily database backup finished successfully.",     time: "Yesterday",  read: true },
  { id: 8, type: "message", title: "New mention",            body: "Carol Chen mentioned you in Project Alpha.",       time: "2 days ago", read: true,  initials: "CC" },
];

const iconMap: Record<string, React.ElementType> = {
  user: UserPlusIcon, order: ShoppingCartIcon, alert: AlertCircleIcon, message: MessageSquareIcon,
};
const colorMap: Record<string, string> = {
  user: "bg-primary text-primary-foreground",
  order: "bg-primary/80 text-primary-foreground",
  alert: "bg-destructive text-white",
  message: "bg-secondary text-secondary-foreground border",
};

function NotifIcon({ type, initials }: { type: string; initials?: string }) {
  const Icon = iconMap[type];
  if (initials) {
    return <Avatar className="size-9 shrink-0"><AvatarFallback className="text-xs">{initials}</AvatarFallback></Avatar>;
  }
  return (
    <div className={`size-9 rounded-full flex items-center justify-center shrink-0 ${colorMap[type]}`}>
      <Icon className="size-4" />
    </div>
  );
}

function NotifItem({ n }: { n: Notif }) {
  return (
    <div className={`flex items-start gap-3 px-4 py-3 transition-colors hover:bg-muted/40 ${!n.read ? "bg-primary/5" : ""}`}>
      <NotifIcon type={n.type} initials={n.initials} />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className={`text-sm leading-tight ${!n.read ? "font-medium" : ""}`}>{n.title}</p>
          <span className="text-muted-foreground shrink-0 text-xs">{n.time}</span>
        </div>
        <p className="text-muted-foreground mt-0.5 text-xs">{n.body}</p>
      </div>
      {!n.read && <div className="mt-2 size-2 shrink-0 rounded-full bg-primary" />}
    </div>
  );
}

function NotificationsList() {
  const unread = notifications.filter(n => !n.read);
  const read   = notifications.filter(n => n.read);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>{unread.length} unread</CardDescription>
        <CardAction className="flex gap-2">
          <Button variant="ghost" size="sm"><CheckCheckIcon />Mark all read</Button>
          <Button variant="ghost" size="sm"><FilterIcon /></Button>
        </CardAction>
      </CardHeader>
      <div>
        {unread.length > 0 && (
          <>
            <div className="px-4 py-2">
              <p className="text-muted-foreground text-xs uppercase tracking-widest">New</p>
            </div>
            {unread.map(n => <NotifItem key={n.id} n={n} />)}
            <Separator />
          </>
        )}
        <div className="px-4 py-2">
          <p className="text-muted-foreground text-xs uppercase tracking-widest">Earlier</p>
        </div>
        {read.map(n => <NotifItem key={n.id} n={n} />)}
      </div>
    </Card>
  );
}

const activityLog = [
  { actor: "Alice Morgan", initials: "AM", action: "created",  target: "Project Alpha",   time: "Jun 27, 10:02 AM" },
  { actor: "Bob Kelley",   initials: "BK", action: "invited",  target: "Eva Santos",      time: "Jun 27, 09:48 AM" },
  { actor: "Carol Chen",   initials: "CC", action: "updated",  target: "Design tokens v2",time: "Jun 26, 04:15 PM" },
  { actor: "Alice Morgan", initials: "AM", action: "deleted",  target: "Old workspace",   time: "Jun 26, 02:30 PM" },
  { actor: "Frank Liu",    initials: "FL", action: "exported", target: "June report",     time: "Jun 25, 11:20 AM" },
  { actor: "David Park",   initials: "DP", action: "joined",   target: "Team Engineering",time: "Jun 25, 09:00 AM" },
  { actor: "Eva Santos",   initials: "ES", action: "upgraded", target: "plan to Pro",     time: "Jun 24, 03:44 PM" },
];

function ActivityLog() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Log</CardTitle>
        <CardDescription>Complete history of actions in your workspace</CardDescription>
        <CardAction><Button variant="outline" size="sm"><TrashIcon />Clear log</Button></CardAction>
      </CardHeader>
      <div className="relative px-4 pb-4">
        <div className="absolute left-8 top-0 bottom-4 w-px bg-border" />
        <ul className="flex flex-col gap-4">
          {activityLog.map((a, i) => (
            <li key={i} className="relative flex items-start gap-3 pl-4">
              <Avatar className="size-8 shrink-0 ring-2 ring-background z-10">
                <AvatarFallback className="text-xs">{a.initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-1 items-start justify-between gap-2 pt-1">
                <p className="text-sm">
                  <span className="font-medium">{a.actor}</span>
                  <span className="text-muted-foreground"> {a.action} </span>
                  <span className="font-medium">{a.target}</span>
                </p>
                <span className="text-muted-foreground shrink-0 text-xs">{a.time}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

export function NotificationsDemo() {
  const unreadCount = notifications.filter(n => !n.read).length;
  return (
    <Tabs defaultValue="notifications">
      <TabsList>
        <TabsTrigger value="notifications">
          Notifications
          <Badge className="ml-1 px-1.5 text-[11px]">{unreadCount}</Badge>
        </TabsTrigger>
        <TabsTrigger value="activity">Activity Log</TabsTrigger>
      </TabsList>
      <TabsContent value="notifications" className="mt-6"><NotificationsList /></TabsContent>
      <TabsContent value="activity"      className="mt-6"><ActivityLog /></TabsContent>
    </Tabs>
  );
}
