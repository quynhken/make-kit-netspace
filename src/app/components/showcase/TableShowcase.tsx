import { useState } from "react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Table, TableHeader, TableBody, TableHead,
  TableRow, TableCell, TableCaption, TableFooter,
} from "../ui/table";
import { SearchIcon } from "lucide-react";

const data = [
  { id: "INV-001", name: "Alice Morgan", email: "alice@acme.com", amount: "$299.00", status: "Paid" as const },
  { id: "INV-002", name: "Bob Kelley", email: "bob@acme.com", amount: "$49.00", status: "Pending" as const },
  { id: "INV-003", name: "Carol Chen", email: "carol@acme.com", amount: "$899.00", status: "Paid" as const },
  { id: "INV-004", name: "David Park", email: "david@acme.com", amount: "$149.00", status: "Failed" as const },
  { id: "INV-005", name: "Eva Santos", email: "eva@acme.com", amount: "$299.00", status: "Pending" as const },
  { id: "INV-006", name: "Frank Liu", email: "frank@acme.com", amount: "$49.00", status: "Paid" as const },
];

const statusMap: Record<string, "default" | "outline" | "destructive"> = {
  Paid: "default",
  Pending: "outline",
  Failed: "destructive",
};

function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("");
}

export function TableShowcase() {
  const [search, setSearch] = useState("");
  const filtered = data.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.id.toLowerCase().includes(search.toLowerCase())
  );
  const total = filtered.reduce((acc, r) => acc + parseFloat(r.amount.replace("$", "")), 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative max-w-xs">
        <SearchIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input placeholder="Search…" className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableCaption className="mb-3">Invoice list — {filtered.length} results</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-20" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-muted-foreground py-10 text-center">No results found.</TableCell>
              </TableRow>
            ) : filtered.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-mono text-sm">{row.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="size-7">
                      <AvatarFallback className="text-xs">{initials(row.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm">{row.name}</p>
                      <p className="text-muted-foreground text-xs">{row.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusMap[row.status]}>{row.status}</Badge>
                </TableCell>
                <TableCell className="text-right font-medium">{row.amount}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell className="text-right">${total.toFixed(2)}</TableCell>
              <TableCell />
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  );
}
