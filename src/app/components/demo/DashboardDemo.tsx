import React from "react";
import {
  TrendingUpIcon, UsersIcon, ShoppingCartIcon, DollarSignIcon,
  ArrowUpIcon, ArrowDownIcon, MoreHorizontalIcon,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, CardAction } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Separator } from "../ui/separator";

const stats = [
  { label: "Total Revenue", value: "$128,450", change: "+14.2%", up: true, icon: DollarSignIcon },
  { label: "Active Users",  value: "8,192",    change: "+6.1%",  up: true, icon: UsersIcon },
  { label: "New Orders",    value: "2,847",    change: "+9.3%",  up: true, icon: ShoppingCartIcon },
  { label: "Churn Rate",    value: "3.4%",     change: "+0.8%",  up: false, icon: TrendingUpIcon },
];

const recentOrders = [
  { id: "#ORD-4421", user: "Alice Morgan",  initials: "AM", amount: "$299", status: "Paid",       time: "2 min ago" },
  { id: "#ORD-4420", user: "Bob Kelley",    initials: "BK", amount: "$49",  status: "Processing", time: "18 min ago" },
  { id: "#ORD-4419", user: "Carol Chen",    initials: "CC", amount: "$899", status: "Paid",       time: "1 hr ago" },
  { id: "#ORD-4418", user: "David Park",    initials: "DP", amount: "$149", status: "Failed",     time: "3 hr ago" },
  { id: "#ORD-4417", user: "Eva Santos",    initials: "ES", amount: "$299", status: "Paid",       time: "5 hr ago" },
];

const statusVariant: Record<string, "default" | "outline" | "destructive" | "secondary"> = {
  Paid: "default", Processing: "outline", Failed: "destructive",
};

const activity = [
  { text: "New user registered",       sub: "Eva Santos joined",         time: "2m",  color: "bg-primary" },
  { text: "Order #4421 completed",     sub: "Payment confirmed",         time: "18m", color: "bg-primary" },
  { text: "Report generated",          sub: "Monthly report — June",     time: "1h",  color: "bg-secondary border" },
  { text: "Plan upgraded",             sub: "Frank Liu → Enterprise",    time: "2h",  color: "bg-primary" },
  { text: "Server alert resolved",     sub: "High memory usage cleared", time: "4h",  color: "bg-destructive" },
  { text: "New comment on ticket #39", sub: "Support ticket — billing",  time: "6h",  color: "bg-secondary border" },
];

const chartBars = [65, 40, 82, 55, 90, 72, 48, 95, 60, 78, 85, 70];
const months    = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function OverviewTab() {
  return (
    <div className="flex flex-col gap-6">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-muted-foreground text-sm">{s.label}</CardTitle>
                <div className="bg-muted flex size-8 items-center justify-center rounded-md">
                  <Icon className="text-muted-foreground size-4" />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-2xl">{s.value}</p>
                <div className="mt-1 flex items-center gap-1">
                  {s.up ? <ArrowUpIcon className="size-3 text-primary" /> : <ArrowDownIcon className="size-3 text-destructive" />}
                  <Badge variant={s.up ? "default" : "destructive"} className="text-xs">{s.change}</Badge>
                  <span className="text-muted-foreground text-xs">vs last month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Bar chart + Activity */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue — 2026</CardDescription>
            <CardAction>
              <Button variant="outline" size="sm">Export</Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-1.5 h-40">
              {chartBars.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-sm bg-primary/80 hover:bg-primary transition-colors"
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-muted-foreground text-[10px]">{months[i]}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity</CardTitle>
            <CardDescription>Recent platform events</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-3">
              {activity.map((a, i) => (
                <li key={i} className="flex gap-3">
                  <div className={`mt-1 size-2 shrink-0 rounded-full ${a.color}`} />
                  <div className="flex flex-1 items-start justify-between gap-2">
                    <div>
                      <p className="text-sm leading-tight">{a.text}</p>
                      <p className="text-muted-foreground text-xs">{a.sub}</p>
                    </div>
                    <span className="text-muted-foreground shrink-0 text-xs">{a.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <CardDescription>Latest 5 transactions across all plans</CardDescription>
          <CardAction>
            <Button variant="ghost" size="sm">View all</Button>
          </CardAction>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="font-mono text-sm">{o.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="size-7">
                        <AvatarFallback className="text-xs">{o.initials}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{o.user}</span>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant={statusVariant[o.status]}>{o.status}</Badge></TableCell>
                  <TableCell className="text-right font-medium">{o.amount}</TableCell>
                  <TableCell className="text-muted-foreground text-right text-sm">{o.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function AnalyticsTab() {
  const segments = [
    { label: "Direct",   pct: 38, color: "bg-primary" },
    { label: "Organic",  pct: 27, color: "bg-primary/70" },
    { label: "Referral", pct: 20, color: "bg-primary/40" },
    { label: "Social",   pct: 15, color: "bg-muted" },
  ];
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Traffic Sources</CardTitle><CardDescription>Where visitors come from</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-3">
          {segments.map((s) => (
            <div key={s.label}>
              <div className="flex justify-between text-sm mb-1">
                <span>{s.label}</span>
                <span className="text-muted-foreground">{s.pct}%</span>
              </div>
              <div className="bg-muted h-2 rounded-full">
                <div className={`${s.color} h-2 rounded-full transition-all`} style={{ width: `${s.pct}%` }} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Top Pages</CardTitle><CardDescription>Most visited routes</CardDescription></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader><TableRow>
              <TableHead>Page</TableHead>
              <TableHead className="text-right">Views</TableHead>
              <TableHead className="text-right">Bounce</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {[
                ["/dashboard",  "12,480", "22%"],
                ["/products",   "8,320",  "34%"],
                ["/users",      "6,109",  "18%"],
                ["/settings",   "3,870",  "41%"],
                ["/reports",    "2,540",  "29%"],
              ].map(([page, views, bounce]) => (
                <TableRow key={page}>
                  <TableCell className="font-mono text-sm">{page}</TableCell>
                  <TableCell className="text-right">{views}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{bounce}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader><CardTitle>User Retention</CardTitle><CardDescription>Cohort analysis — last 6 months</CardDescription></CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {["Cohort", "Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"].map((h) => (
              <div key={h} className="text-muted-foreground font-medium py-1">{h}</div>
            ))}
            {[
              ["Jan", 100, 72, 58, 49, 41, 38],
              ["Feb", 100, 68, 54, 44, 38, 33],
              ["Mar", 100, 75, 61, 53, 47, null],
              ["Apr", 100, 71, 59, 50, null, null],
              ["May", 100, 74, 62, null, null, null],
              ["Jun", 100, 69, null, null, null, null],
            ].map(([month, ...weeks]) => (
              <React.Fragment key={month as string}>
                <div className="text-muted-foreground py-1.5 font-medium">{month}</div>
                {weeks.map((w, i) => (
                  <div key={i} className={`rounded py-1.5 text-xs font-medium ${w === null ? "bg-transparent text-transparent" : w as number >= 70 ? "bg-primary text-primary-foreground" : w as number >= 50 ? "bg-primary/50 text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                    {w !== null ? `${w}%` : "—"}
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function DashboardDemo() {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-6"><OverviewTab /></TabsContent>
      <TabsContent value="analytics" className="mt-6"><AnalyticsTab /></TabsContent>
    </Tabs>
  );
}
