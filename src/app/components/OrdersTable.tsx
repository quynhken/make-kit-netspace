import { useState } from "react";
import { SearchIcon } from "lucide-react";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

type Order = {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: "Delivered" | "Processing" | "Cancelled" | "Refunded";
  date: string;
};

const orders: Order[] = [
  { id: "#ORD-8821", customer: "Alice Morgan", product: "Pro Plan", amount: "$299.00", status: "Delivered", date: "Jun 25, 2026" },
  { id: "#ORD-8820", customer: "Frank Liu", product: "Enterprise Plan", amount: "$899.00", status: "Processing", date: "Jun 25, 2026" },
  { id: "#ORD-8819", customer: "Bob Kelley", product: "Starter Plan", amount: "$49.00", status: "Delivered", date: "Jun 24, 2026" },
  { id: "#ORD-8818", customer: "Eva Santos", product: "Pro Plan", amount: "$299.00", status: "Cancelled", date: "Jun 23, 2026" },
  { id: "#ORD-8817", customer: "David Park", product: "Starter Plan", amount: "$49.00", status: "Refunded", date: "Jun 22, 2026" },
  { id: "#ORD-8816", customer: "Grace Kim", product: "Pro Plan", amount: "$299.00", status: "Delivered", date: "Jun 21, 2026" },
  { id: "#ORD-8815", customer: "Carol Chen", product: "Enterprise Plan", amount: "$899.00", status: "Processing", date: "Jun 20, 2026" },
];

const statusVariant: Record<Order["status"], "default" | "secondary" | "destructive" | "outline"> = {
  Delivered: "default",
  Processing: "outline",
  Cancelled: "destructive",
  Refunded: "secondary",
};

export function OrdersTable() {
  const [search, setSearch] = useState("");

  const filtered = orders.filter(
    (o) =>
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="relative max-w-xs">
        <SearchIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input
          placeholder="Search orders…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-muted-foreground py-10 text-center">
                  No orders found.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-sm">{order.id}</TableCell>
                  <TableCell className="text-sm">{order.customer}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{order.product}</TableCell>
                  <TableCell className="text-sm font-medium">{order.amount}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{order.date}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
