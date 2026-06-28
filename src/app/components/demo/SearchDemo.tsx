import { useState } from "react";
import { SearchIcon, ClockIcon, TrendingUpIcon, UserIcon, FileTextIcon, ShoppingCartIcon, XIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

const suggestions = ["alice morgan", "order #ORD-8821", "pro plan", "june report", "design tokens"];
const trending    = ["authentication", "dashboard", "user management", "settings", "api keys"];

const results = {
  users: [
    { name: "Alice Morgan",  role: "Admin",  initials: "AM", email: "alice@acme.com"  },
    { name: "Alice Chen",    role: "Viewer", initials: "AC", email: "alice.c@acme.com" },
  ],
  orders: [
    { id: "#ORD-8821", customer: "Alice Morgan", amount: "$299", status: "Delivered" },
    { id: "#ORD-7412", customer: "Alice Chen",   amount: "$49",  status: "Paid" },
  ],
  files: [
    { name: "Alice Morgan — Contract.pdf", size: "1.2 MB", modified: "Jun 25, 2026" },
    { name: "Alice Bio.docx",              size: "84 KB",  modified: "Jun 12, 2026" },
  ],
  products: [
    { name: "Pro Plan — Annual", price: "$299", category: "Subscription" },
  ],
};

export function SearchDemo() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const showSuggestions = query.length > 0 && !submitted;
  const showResults     = submitted && query.length > 0;
  const totalResults    = results.users.length + results.orders.length + results.files.length + results.products.length;

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") setSubmitted(true);
  }

  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto">
      {/* Search input */}
      <div className="relative">
        <SearchIcon className="text-muted-foreground absolute top-1/2 left-4 size-5 -translate-y-1/2" />
        <Input
          placeholder="Search everything…"
          className="h-12 pl-12 pr-12 text-base"
          value={query}
          onChange={e => { setQuery(e.target.value); setSubmitted(false); }}
          onKeyDown={handleKey}
        />
        {query && (
          <Button variant="ghost" size="icon" className="absolute top-1/2 right-1 -translate-y-1/2 size-9"
            onClick={() => { setQuery(""); setSubmitted(false); }}>
            <XIcon />
          </Button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && (
        <Card className="-mt-4">
          <CardContent className="py-2 px-0">
            <div className="px-3 py-1.5">
              <p className="text-muted-foreground text-xs uppercase tracking-widest">Suggestions</p>
            </div>
            {suggestions
              .filter(s => s.includes(query.toLowerCase()))
              .map(s => (
                <button
                  key={s}
                  onClick={() => { setQuery(s); setSubmitted(true); }}
                  className="flex w-full items-center gap-3 px-3 py-2 text-sm hover:bg-muted/60 transition-colors"
                >
                  <SearchIcon className="text-muted-foreground size-4 shrink-0" />
                  <span>{s}</span>
                </button>
              ))}
            {suggestions.filter(s => s.includes(query.toLowerCase())).length === 0 && (
              <button
                onClick={() => setSubmitted(true)}
                className="flex w-full items-center gap-3 px-3 py-2 text-sm hover:bg-muted/60"
              >
                <SearchIcon className="text-muted-foreground size-4" />
                <span>Search for "<strong>{query}</strong>"</span>
              </button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Empty state (initial) */}
      {!query && !showResults && (
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader><CardTitle className="text-sm">Recent searches</CardTitle></CardHeader>
            <CardContent className="flex flex-col gap-1 pt-0">
              {["pro plan", "frank liu", "order #ORD-8820"].map(s => (
                <button key={s} onClick={() => { setQuery(s); setSubmitted(true); }}
                  className="flex items-center gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted/60 transition-colors">
                  <ClockIcon className="text-muted-foreground size-4" />
                  <span>{s}</span>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-sm">Trending</CardTitle></CardHeader>
            <CardContent className="pt-0 flex flex-wrap gap-2">
              {trending.map(t => (
                <Badge key={t} variant="outline" className="cursor-pointer hover:bg-muted"
                  onClick={() => { setQuery(t); setSubmitted(true); }}>
                  <TrendingUpIcon className="size-3" />{t}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Search results */}
      {showResults && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{totalResults} results for "<strong className="text-foreground">{query}</strong>"</p>
          </div>

          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All <Badge variant="secondary" className="ml-1 text-xs px-1.5">{totalResults}</Badge></TabsTrigger>
              <TabsTrigger value="users">Users <Badge variant="secondary" className="ml-1 text-xs px-1.5">{results.users.length}</Badge></TabsTrigger>
              <TabsTrigger value="orders">Orders <Badge variant="secondary" className="ml-1 text-xs px-1.5">{results.orders.length}</Badge></TabsTrigger>
              <TabsTrigger value="files">Files <Badge variant="secondary" className="ml-1 text-xs px-1.5">{results.files.length}</Badge></TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-4 flex flex-col gap-4">
              {/* Users */}
              <div>
                <p className="text-muted-foreground mb-2 text-xs uppercase tracking-widest">Users</p>
                <Card>
                  {results.users.map((u, i) => (
                    <div key={u.email}>
                      {i > 0 && <Separator />}
                      <div className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors">
                        <Avatar className="size-8"><AvatarFallback className="text-xs">{u.initials}</AvatarFallback></Avatar>
                        <div><p className="text-sm font-medium">{u.name}</p><p className="text-muted-foreground text-xs">{u.email}</p></div>
                        <Badge variant="outline" className="ml-auto">{u.role}</Badge>
                      </div>
                    </div>
                  ))}
                </Card>
              </div>

              {/* Orders */}
              <div>
                <p className="text-muted-foreground mb-2 text-xs uppercase tracking-widest">Orders</p>
                <Card>
                  {results.orders.map((o, i) => (
                    <div key={o.id}>
                      {i > 0 && <Separator />}
                      <div className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors">
                        <div className="bg-muted flex size-8 items-center justify-center rounded-md">
                          <ShoppingCartIcon className="size-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-mono">{o.id}</p>
                          <p className="text-muted-foreground text-xs">{o.customer}</p>
                        </div>
                        <span className="font-medium text-sm">{o.amount}</span>
                        <Badge variant="default">{o.status}</Badge>
                      </div>
                    </div>
                  ))}
                </Card>
              </div>

              {/* Files */}
              <div>
                <p className="text-muted-foreground mb-2 text-xs uppercase tracking-widest">Files</p>
                <Card>
                  {results.files.map((f, i) => (
                    <div key={f.name}>
                      {i > 0 && <Separator />}
                      <div className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40 transition-colors">
                        <div className="bg-muted flex size-8 items-center justify-center rounded-md">
                          <FileTextIcon className="size-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1"><p className="text-sm">{f.name}</p><p className="text-muted-foreground text-xs">{f.size} · {f.modified}</p></div>
                        <Button variant="ghost" size="sm">Open</Button>
                      </div>
                    </div>
                  ))}
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="users" className="mt-4">
              <Card>
                {results.users.map((u, i) => (
                  <div key={u.email}>
                    {i > 0 && <Separator />}
                    <div className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40">
                      <Avatar className="size-8"><AvatarFallback className="text-xs">{u.initials}</AvatarFallback></Avatar>
                      <div><p className="text-sm font-medium">{u.name}</p><p className="text-muted-foreground text-xs">{u.email}</p></div>
                      <Badge variant="outline" className="ml-auto">{u.role}</Badge>
                    </div>
                  </div>
                ))}
              </Card>
            </TabsContent>

            <TabsContent value="orders" className="mt-4">
              <Card>
                {results.orders.map((o, i) => (
                  <div key={o.id}>
                    {i > 0 && <Separator />}
                    <div className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40">
                      <div className="flex-1"><p className="text-sm font-mono">{o.id}</p><p className="text-muted-foreground text-xs">{o.customer}</p></div>
                      <span className="font-medium text-sm">{o.amount}</span>
                      <Badge variant="default">{o.status}</Badge>
                    </div>
                  </div>
                ))}
              </Card>
            </TabsContent>

            <TabsContent value="files" className="mt-4">
              <Card>
                {results.files.map((f, i) => (
                  <div key={f.name}>
                    {i > 0 && <Separator />}
                    <div className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40">
                      <div className="flex-1"><p className="text-sm">{f.name}</p><p className="text-muted-foreground text-xs">{f.size} · {f.modified}</p></div>
                      <Button variant="ghost" size="sm">Open</Button>
                    </div>
                  </div>
                ))}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}
