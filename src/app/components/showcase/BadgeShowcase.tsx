import { CheckCircleIcon, AlertCircleIcon, ClockIcon, XCircleIcon } from "lucide-react";
import { Badge } from "../ui/badge";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-xs uppercase tracking-widest">{title}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export function BadgeShowcase() {
  return (
    <div className="flex flex-col gap-8">
      <Section title="Variants">
        <Badge variant="default">Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </Section>

      <Section title="With icons">
        <Badge variant="default"><CheckCircleIcon />Completed</Badge>
        <Badge variant="secondary"><ClockIcon />Pending</Badge>
        <Badge variant="outline"><AlertCircleIcon />Warning</Badge>
        <Badge variant="destructive"><XCircleIcon />Failed</Badge>
      </Section>

      <Section title="Status labels">
        <Badge variant="default">Active</Badge>
        <Badge variant="secondary">Draft</Badge>
        <Badge variant="outline">Review</Badge>
        <Badge variant="destructive">Archived</Badge>
      </Section>

      <Section title="Version / tag style">
        <Badge variant="outline">v1.0.0</Badge>
        <Badge variant="outline">React</Badge>
        <Badge variant="outline">TypeScript</Badge>
        <Badge variant="outline">Tailwind</Badge>
        <Badge variant="secondary">shadcn/ui</Badge>
      </Section>

      <Section title="Counts / numbers">
        <Badge>3 new</Badge>
        <Badge variant="secondary">42 results</Badge>
        <Badge variant="destructive">12 errors</Badge>
        <Badge variant="outline">100+</Badge>
      </Section>

      <Section title="Inline usage">
        <p className="text-sm">
          Deployment <Badge variant="default" className="mx-1">Succeeded</Badge> in 47 seconds.
          Build <Badge variant="secondary" className="mx-1">Queued</Badge> — waiting for runner.
          Last run <Badge variant="destructive" className="mx-1">Failed</Badge> — see logs.
        </p>
      </Section>
    </div>
  );
}
