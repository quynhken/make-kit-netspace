import { PlusIcon, TrashIcon, DownloadIcon, SendIcon } from "lucide-react";
import { Button } from "../ui/button";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-xs uppercase tracking-widest">{title}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export function ButtonShowcase() {
  return (
    <div className="flex flex-col gap-8">
      <Section title="Variants">
        <Button variant="default">Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">Destructive</Button>
      </Section>

      <Section title="Sizes">
        <Button size="lg">Large</Button>
        <Button size="default">Default</Button>
        <Button size="sm">Small</Button>
        <Button size="icon"><PlusIcon /></Button>
      </Section>

      <Section title="With Icons">
        <Button><PlusIcon /> Create</Button>
        <Button variant="outline"><DownloadIcon /> Export</Button>
        <Button variant="destructive"><TrashIcon /> Delete</Button>
        <Button variant="secondary"><SendIcon /> Send</Button>
      </Section>

      <Section title="States">
        <Button disabled>Disabled</Button>
        <Button variant="outline" disabled>Disabled Outline</Button>
        <Button variant="destructive" disabled>Disabled Destructive</Button>
      </Section>
    </div>
  );
}
