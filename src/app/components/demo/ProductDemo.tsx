import { useState } from "react";
import { PlusIcon, SearchIcon, MoreHorizontalIcon, GridIcon, ListIcon, StarIcon, TagIcon } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription, CardAction } from "../ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Textarea } from "../ui/textarea";
import { Separator } from "../ui/separator";

const products = [
  { id: 1, name: "Pro Plan — Annual",     sku: "PRO-ANN",  category: "Subscription", price: "$299",  stock: "∞",  status: "Active",   rating: 4.9, reviews: 248 },
  { id: 2, name: "Starter Plan",          sku: "START-01", category: "Subscription", price: "$49",   stock: "∞",  status: "Active",   rating: 4.7, reviews: 542 },
  { id: 3, name: "Enterprise Plan",       sku: "ENT-01",   category: "Subscription", price: "$899",  stock: "∞",  status: "Active",   rating: 4.8, reviews: 89 },
  { id: 4, name: "Priority Support",      sku: "SUP-PRI",  category: "Add-on",       price: "$49",   stock: "∞",  status: "Active",   rating: 4.6, reviews: 174 },
  { id: 5, name: "Data Export Add-on",    sku: "ADD-EXP",  category: "Add-on",       price: "$29",   stock: "∞",  status: "Inactive", rating: 4.2, reviews: 31 },
  { id: 6, name: "White-label License",   sku: "WL-01",    category: "License",      price: "$1,299",stock: "12", status: "Active",   rating: 5.0, reviews: 7 },
];

const colors = ["bg-primary", "bg-primary/70", "bg-primary/40", "bg-muted", "bg-secondary", "bg-muted"];

function ProductListTab() {
  const [view, setView] = useState<"grid"|"list">("list");
  const [search, setSearch] = useState("");
  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="relative">
            <SearchIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input placeholder="Search products…" className="pl-9 w-64" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <Select>
            <SelectTrigger className="w-36"><TagIcon className="size-4 mr-1" /><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              <SelectItem value="sub">Subscription</SelectItem>
              <SelectItem value="addon">Add-on</SelectItem>
              <SelectItem value="license">License</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-md border overflow-hidden">
            <Button variant={view === "grid" ? "default" : "ghost"} size="icon" className="rounded-none size-9" onClick={() => setView("grid")}><GridIcon /></Button>
            <Button variant={view === "list" ? "default" : "ghost"} size="icon" className="rounded-none size-9" onClick={() => setView("list")}><ListIcon /></Button>
          </div>
          <Dialog>
            <DialogTrigger asChild><Button size="sm"><PlusIcon />Add product</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Create product</DialogTitle><DialogDescription>Add a new product to your catalog.</DialogDescription></DialogHeader>
              <div className="flex flex-col gap-3 py-2">
                <div className="flex flex-col gap-1.5"><Label>Product name</Label><Input placeholder="e.g. Premium Plan" /></div>
                <div className="flex flex-col gap-1.5"><Label>SKU</Label><Input placeholder="e.g. PREM-01" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Label>Category</Label>
                    <Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent><SelectItem value="sub">Subscription</SelectItem><SelectItem value="addon">Add-on</SelectItem><SelectItem value="license">License</SelectItem></SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-1.5"><Label>Price</Label><Input placeholder="$0.00" /></div>
                </div>
                <div className="flex flex-col gap-1.5"><Label>Description</Label><Textarea placeholder="Product description…" rows={3} /></div>
              </div>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <Button>Create product</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {view === "list" ? (
        <div className="rounded-lg border">
          <Table>
            <TableHeader><TableRow>
              <TableHead>Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead className="w-10" />
            </TableRow></TableHeader>
            <TableBody>
              {filtered.map(p => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">{p.sku}</TableCell>
                  <TableCell><Badge variant="outline">{p.category}</Badge></TableCell>
                  <TableCell className="font-medium">{p.price}</TableCell>
                  <TableCell><Badge variant={p.status === "Active" ? "default" : "secondary"}>{p.status}</Badge></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <StarIcon className="size-3 fill-primary text-primary" />
                      <span className="text-sm">{p.rating}</span>
                      <span className="text-muted-foreground text-xs">({p.reviews})</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="size-8"><MoreHorizontalIcon /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {filtered.map((p, i) => (
            <Card key={p.id} className="overflow-hidden">
              <div className={`h-32 ${colors[i % colors.length]} flex items-center justify-center`}>
                <span className="text-3xl font-bold text-primary-foreground opacity-30">{p.sku}</span>
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-1">
                  <CardTitle className="text-sm leading-snug">{p.name}</CardTitle>
                  <Badge variant={p.status === "Active" ? "default" : "secondary"} className="shrink-0 text-xs">{p.status}</Badge>
                </div>
                <CardDescription className="text-xs">{p.category}</CardDescription>
              </CardHeader>
              <CardFooter className="flex items-center justify-between pt-0">
                <span className="font-semibold">{p.price}</span>
                <div className="flex items-center gap-1">
                  <StarIcon className="size-3 fill-primary text-primary" />
                  <span className="text-xs">{p.rating}</span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductDetailTab() {
  const p = products[0];
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2 flex flex-col gap-4">
        <Card>
          <div className="bg-primary/10 h-48 flex items-center justify-center rounded-t-xl">
            <span className="text-5xl font-bold text-primary opacity-20">{p.sku}</span>
          </div>
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <div>
                <CardTitle>{p.name}</CardTitle>
                <CardDescription className="font-mono text-xs mt-1">{p.sku}</CardDescription>
              </div>
              <Badge>{p.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-muted-foreground text-sm">Includes unlimited seats, priority support, advanced analytics, custom integrations, and a dedicated account manager. Billed annually.</p>
            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className={`size-4 ${i < Math.floor(p.rating) ? "fill-primary text-primary" : "text-muted"}`} />
              ))}
              <span className="text-sm">{p.rating}</span>
              <span className="text-muted-foreground text-sm">({p.reviews} reviews)</span>
            </div>
            <Separator />
            <div className="grid grid-cols-3 gap-4 text-sm">
              {[["Category", p.category], ["Stock", p.stock], ["Price", p.price]].map(([l, v]) => (
                <div key={l}><p className="text-muted-foreground text-xs">{l}</p><p className="font-medium mt-0.5">{v}</p></div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="gap-2">
            <Button>Edit product</Button>
            <Button variant="outline">Duplicate</Button>
            <Button variant="destructive" className="ml-auto">Delete</Button>
          </CardFooter>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader><CardTitle>Sales</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-3">
            {[["Total revenue", "$74,452"], ["Orders", "248"], ["Avg. order", "$299"], ["Refunds", "3"]].map(([l, v]) => (
              <div key={l} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{l}</span>
                <span className="font-medium">{v}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Categories</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {["Subscription", "Annual", "Pro", "Featured"].map(t => (
              <Badge key={t} variant="outline">{t}</Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function ProductDemo() {
  return (
    <Tabs defaultValue="list">
      <TabsList>
        <TabsTrigger value="list">Product List</TabsTrigger>
        <TabsTrigger value="detail">Product Detail</TabsTrigger>
      </TabsList>
      <TabsContent value="list" className="mt-6"><ProductListTab /></TabsContent>
      <TabsContent value="detail" className="mt-6"><ProductDetailTab /></TabsContent>
    </Tabs>
  );
}
