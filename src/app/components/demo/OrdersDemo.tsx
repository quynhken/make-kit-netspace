import { useState } from "react";
import { SearchIcon, FilterIcon, DownloadIcon, MoreHorizontalIcon, PrinterIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Separator } from "../ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

const orders = [
  { id: "#ORD-8821", customer: "Alice Morgan",  initials: "AM", plan: "Pro Plan",        amount: "$299.00", status: "Delivered",  date: "Jun 25, 2026" },
  { id: "#ORD-8820", customer: "Frank Liu",      initials: "FL", plan: "Enterprise Plan", amount: "$899.00", status: "Processing", date: "Jun 25, 2026" },
  { id: "#ORD-8819", customer: "Bob Kelley",     initials: "BK", plan: "Starter Plan",    amount: "$49.00",  status: "Delivered",  date: "Jun 24, 2026" },
  { id: "#ORD-8818", customer: "Eva Santos",     initials: "ES", plan: "Pro Plan",        amount: "$299.00", status: "Cancelled",  date: "Jun 23, 2026" },
  { id: "#ORD-8817", customer: "David Park",     initials: "DP", plan: "Starter Plan",    amount: "$49.00",  status: "Refunded",   date: "Jun 22, 2026" },
  { id: "#ORD-8816", customer: "Grace Kim",      initials: "GK", plan: "Pro Plan",        amount: "$299.00", status: "Delivered",  date: "Jun 21, 2026" },
  { id: "#ORD-8815", customer: "Carol Chen",     initials: "CC", plan: "Enterprise Plan", amount: "$899.00", status: "Processing", date: "Jun 20, 2026" },
];

const statusV: Record<string, "default"|"outline"|"destructive"|"secondary"> = {
  Delivered: "default", Processing: "outline", Cancelled: "destructive", Refunded: "secondary",
};

function InvoiceDialog({ order }: { order: typeof orders[0] }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <DropdownMenuItem onSelect={e => e.preventDefault()}><PrinterIcon />View invoice</DropdownMenuItem>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Invoice {order.id}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between text-sm">
            <div><p className="font-semibold">Acme Inc.</p><p className="text-muted-foreground text-xs">123 Main St, SF CA 94102</p></div>
            <Badge variant={statusV[order.status]}>{order.status}</Badge>
          </div>
          <Separator />
          <div className="flex flex-col gap-1 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Customer</span><span>{order.customer}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span>{order.date}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Order ID</span><span className="font-mono">{order.id}</span></div>
          </div>
          <Separator />
          <div className="flex justify-between text-sm">
            <span>{order.plan}</span>
            <span>{order.amount}</span>
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Tax (10%)</span>
            <span>${(parseFloat(order.amount.replace("$", "")) * 0.1).toFixed(2)}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>${(parseFloat(order.amount.replace("$", "")) * 1.1).toFixed(2)}</span>
          </div>
          <Button className="w-full"><DownloadIcon />Download PDF</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function OrderListTab() {
  const [search, setSearch] = useState("");
  const filtered = orders.filter(o =>
    o.customer.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search)
  );
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="relative">
            <SearchIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input placeholder="Search orders…" className="pl-9 w-64" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <Select>
            <SelectTrigger className="w-36"><FilterIcon className="size-4 mr-1" /><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline" size="sm"><DownloadIcon />Export CSV</Button>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map(o => (
              <TableRow key={o.id}>
                <TableCell className="font-mono text-sm">{o.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="size-7"><AvatarFallback className="text-xs">{o.initials}</AvatarFallback></Avatar>
                    <span className="text-sm">{o.customer}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">{o.plan}</TableCell>
                <TableCell><Badge variant={statusV[o.status]}>{o.status}</Badge></TableCell>
                <TableCell className="text-muted-foreground text-sm">{o.date}</TableCell>
                <TableCell className="text-right font-medium">{o.amount}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <InvoiceDialog order={o} />
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">Cancel order</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{filtered.length} orders</span>
        <div className="flex gap-1">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">1</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>
      </div>
    </div>
  );
}

function OrderDetailTab() {
  const o = orders[0];
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2 flex flex-col gap-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div><CardTitle>{o.id}</CardTitle><CardDescription>{o.date}</CardDescription></div>
              <Badge variant={statusV[o.status]}>{o.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Unit price</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Pro Plan — Annual</TableCell>
                  <TableCell className="text-right">1</TableCell>
                  <TableCell className="text-right">$299.00</TableCell>
                  <TableCell className="text-right font-medium">$299.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="text-muted-foreground">Add-on: Priority support</TableCell>
                  <TableCell className="text-right">1</TableCell>
                  <TableCell className="text-right">$49.00</TableCell>
                  <TableCell className="text-right font-medium">$49.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="flex flex-col items-end gap-1 text-sm">
            <div className="flex gap-12 text-muted-foreground"><span>Subtotal</span><span>$348.00</span></div>
            <div className="flex gap-12 text-muted-foreground"><span>Tax (10%)</span><span>$34.80</span></div>
            <Separator className="my-1 w-48" />
            <div className="flex gap-12 font-semibold"><span>Total</span><span>$382.80</span></div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader><CardTitle>Timeline</CardTitle></CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Order placed",      time: "Jun 25, 10:02 AM", done: true },
                { label: "Payment confirmed", time: "Jun 25, 10:03 AM", done: true },
                { label: "Provisioning",      time: "Jun 25, 10:05 AM", done: true },
                { label: "Delivered",         time: "Jun 25, 10:07 AM", done: true },
              ].map((step, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className={`size-2 rounded-full shrink-0 ${step.done ? "bg-primary" : "bg-muted"}`} />
                  <div className="flex flex-1 justify-between text-sm">
                    <span>{step.label}</span>
                    <span className="text-muted-foreground">{step.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader><CardTitle>Customer</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Avatar className="size-10"><AvatarFallback>{o.initials}</AvatarFallback></Avatar>
              <div><p className="text-sm font-medium">{o.customer}</p><p className="text-muted-foreground text-xs">alice@acme.com</p></div>
            </div>
            <Separator />
            {[["Plan", "Pro"], ["Member since", "Jan 2024"], ["Total orders", "14"]].map(([l, v]) => (
              <div key={l} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{l}</span><span>{v}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Actions</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Button variant="outline" className="w-full"><DownloadIcon />Download invoice</Button>
            <Button variant="outline" className="w-full"><PrinterIcon />Print receipt</Button>
            <Button variant="destructive" className="w-full">Cancel order</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function OrdersDemo() {
  return (
    <Tabs defaultValue="list">
      <TabsList>
        <TabsTrigger value="list">Order List</TabsTrigger>
        <TabsTrigger value="detail">Order Detail</TabsTrigger>
      </TabsList>
      <TabsContent value="list" className="mt-6"><OrderListTab /></TabsContent>
      <TabsContent value="detail" className="mt-6"><OrderDetailTab /></TabsContent>
    </Tabs>
  );
}
