import { SearchIcon, EyeIcon, EyeOffIcon } from "lucide-react";
import { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-muted-foreground text-xs uppercase tracking-widest">{title}</p>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

export function InputShowcase() {
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="flex flex-col gap-8 max-w-md">
      <Section title="Basic">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="basic">Label + Input</Label>
          <Input id="basic" placeholder="Enter text…" />
        </div>
      </Section>

      <Section title="Types">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="number">Number</Label>
          <Input id="number" type="number" placeholder="0" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="date">Date</Label>
          <Input id="date" type="date" />
        </div>
      </Section>

      <Section title="Password with toggle">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPw ? "text" : "password"}
              placeholder="••••••••"
              className="pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-0 right-0 size-9"
              onClick={() => setShowPw((v) => !v)}
            >
              {showPw ? <EyeOffIcon /> : <EyeIcon />}
            </Button>
          </div>
        </div>
      </Section>

      <Section title="With icon prefix">
        <div className="relative">
          <SearchIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input placeholder="Search…" className="pl-9" />
        </div>
      </Section>

      <Section title="States">
        <div className="flex flex-col gap-1.5">
          <Label>Disabled</Label>
          <Input disabled placeholder="Disabled input" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label>Read-only</Label>
          <Input readOnly value="Read-only value" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label>Invalid</Label>
          <Input aria-invalid placeholder="Invalid state" />
          <p className="text-destructive text-xs">This field is required.</p>
        </div>
      </Section>

      <Section title="Input + Button row">
        <div className="flex gap-2">
          <Input placeholder="Enter email to subscribe…" type="email" />
          <Button>Subscribe</Button>
        </div>
      </Section>
    </div>
  );
}
