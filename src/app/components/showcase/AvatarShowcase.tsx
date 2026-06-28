import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-xs uppercase tracking-widest">{title}</p>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  );
}

const users = [
  { name: "Alice Morgan", initials: "AM", color: "bg-violet-100 text-violet-700" },
  { name: "Bob Kelley", initials: "BK", color: "bg-blue-100 text-blue-700" },
  { name: "Carol Chen", initials: "CC", color: "bg-emerald-100 text-emerald-700" },
  { name: "David Park", initials: "DP", color: "bg-orange-100 text-orange-700" },
  { name: "Eva Santos", initials: "ES", color: "bg-pink-100 text-pink-700" },
];

export function AvatarShowcase() {
  return (
    <div className="flex flex-col gap-8">
      <Section title="With image (fallback shown)">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="/broken-link.jpg" alt="broken" />
          <AvatarFallback>BL</AvatarFallback>
        </Avatar>
      </Section>

      <Section title="Fallback initials">
        {users.map((u) => (
          <div key={u.name} className="flex flex-col items-center gap-1.5">
            <Avatar>
              <AvatarFallback className={u.color}>{u.initials}</AvatarFallback>
            </Avatar>
            <p className="text-muted-foreground text-xs">{u.name.split(" ")[0]}</p>
          </div>
        ))}
      </Section>

      <Section title="Sizes">
        <Avatar className="size-6"><AvatarFallback className="text-[10px]">XS</AvatarFallback></Avatar>
        <Avatar className="size-8"><AvatarFallback className="text-xs">SM</AvatarFallback></Avatar>
        <Avatar className="size-10"><AvatarFallback>MD</AvatarFallback></Avatar>
        <Avatar className="size-14"><AvatarFallback className="text-base">LG</AvatarFallback></Avatar>
        <Avatar className="size-20"><AvatarFallback className="text-xl">XL</AvatarFallback></Avatar>
      </Section>

      <Section title="Avatar stack">
        <div className="flex -space-x-3">
          {users.slice(0, 4).map((u) => (
            <Avatar key={u.name} className="size-9 ring-2 ring-background">
              <AvatarFallback className={`text-xs ${u.color}`}>{u.initials}</AvatarFallback>
            </Avatar>
          ))}
          <Avatar className="size-9 ring-2 ring-background">
            <AvatarFallback className="text-xs text-muted-foreground">+8</AvatarFallback>
          </Avatar>
        </div>
      </Section>

      <Section title="With status badge">
        {[
          { label: "Online", color: "bg-green-500" },
          { label: "Away", color: "bg-yellow-500" },
          { label: "Offline", color: "bg-muted" },
        ].map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-1.5">
            <div className="relative">
              <Avatar>
                <AvatarFallback>{s.label[0]}</AvatarFallback>
              </Avatar>
              <span className={`absolute right-0 bottom-0 size-3 rounded-full ring-2 ring-background ${s.color}`} />
            </div>
            <p className="text-muted-foreground text-xs">{s.label}</p>
          </div>
        ))}
      </Section>

      <Section title="In a list">
        <div className="flex flex-col gap-3 w-full max-w-sm">
          {users.map((u) => (
            <div key={u.name} className="flex items-center gap-3">
              <Avatar className="size-9">
                <AvatarFallback className={`text-xs ${u.color}`}>{u.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">{u.name}</p>
                <p className="text-muted-foreground text-xs">{u.name.toLowerCase().replace(" ", ".") + "@acme.com"}</p>
              </div>
              <Badge variant="outline">Member</Badge>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
