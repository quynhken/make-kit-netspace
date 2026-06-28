import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useTheme } from "../../context/ThemeContext";

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-muted-foreground mb-3 text-xs uppercase tracking-widest">{children}</p>
  );
}

function TokenRow({ name, value, children }: { name: string; value?: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2 border-b last:border-0">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium font-mono">{name}</span>
        {value && <span className="text-muted-foreground text-xs">{value}</span>}
      </div>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Color
───────────────────────────────────────────── */

const brandColors = [
  { name: "Primary", cls: "bg-primary", fg: "bg-primary-foreground", label: "bg-primary" },
  { name: "Secondary", cls: "bg-secondary", fg: "bg-secondary-foreground", label: "bg-secondary" },
  { name: "Accent", cls: "bg-accent", fg: "bg-accent-foreground", label: "bg-accent" },
  { name: "Muted", cls: "bg-muted", fg: "bg-muted-foreground", label: "bg-muted" },
  { name: "Destructive", cls: "bg-destructive", fg: "text-white", label: "bg-destructive" },
];

const neutralColors = [
  { name: "Background", cls: "bg-background border", label: "bg-background" },
  { name: "Card", cls: "bg-card border", label: "bg-card" },
  { name: "Popover", cls: "bg-popover border", label: "bg-popover" },
  { name: "Foreground", cls: "bg-foreground", label: "bg-foreground" },
];

const borderColors = [
  { name: "Border", cls: "bg-border", label: "bg-border" },
  { name: "Input", cls: "bg-input", label: "bg-input" },
  { name: "Ring", cls: "bg-ring", label: "bg-ring" },
];

const semanticColors = [
  { name: "Success", desc: "Positive states, confirmations", planned: false, cls: "bg-emerald-500" },
  { name: "Warning", desc: "Caution, attention needed", planned: false, cls: "bg-yellow-400" },
  { name: "Error", desc: "Destructive, errors", planned: false, cls: "bg-destructive" },
  { name: "Info", desc: "Informational states", planned: false, cls: "bg-blue-500" },
];

const chartColors = [1, 2, 3, 4, 5];

function ColorSwatch({ name, cls, label }: { name: string; cls: string; label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className={`h-12 w-full rounded-md ${cls}`} />
      <p className="text-sm font-medium">{name}</p>
      <code className="text-muted-foreground text-xs">{label}</code>
    </div>
  );
}

function ColorTab() {
  const { tokens } = useTheme();

  const liveTokenSwatches: { name: string; cssVar: string; tailwind: string }[] = [
    { name: "Primary",             cssVar: "--primary",             tailwind: "bg-primary" },
    { name: "Primary Foreground",  cssVar: "--primary-foreground",  tailwind: "bg-primary-foreground" },
    { name: "Secondary",           cssVar: "--secondary",           tailwind: "bg-secondary" },
    { name: "Accent",              cssVar: "--accent",              tailwind: "bg-accent" },
    { name: "Muted",               cssVar: "--muted",               tailwind: "bg-muted" },
    { name: "Destructive",         cssVar: "--destructive",         tailwind: "bg-destructive" },
  ];
  const surfaceSwatches = [
    { name: "Background", cssVar: "--background", tailwind: "bg-background" },
    { name: "Card",       cssVar: "--card",       tailwind: "bg-card" },
    { name: "Foreground", cssVar: "--foreground", tailwind: "bg-foreground" },
  ];
  const borderSwatches = [
    { name: "Border", cssVar: "--border", tailwind: "bg-border" },
    { name: "Ring",   cssVar: "--ring",   tailwind: "bg-ring" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <GroupLabel>Brand — live from customizer</GroupLabel>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {liveTokenSwatches.map((s) => (
            <div key={s.name} className="flex flex-col gap-1.5">
              <div
                className="h-12 w-full rounded-md border"
                style={{ background: `var(${s.cssVar})` }}
              />
              <p className="text-sm font-medium">{s.name}</p>
              <code className="text-muted-foreground text-xs">{tokens[s.cssVar as keyof typeof tokens] ?? s.cssVar}</code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Surface</GroupLabel>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {surfaceSwatches.map((s) => (
            <div key={s.name} className="flex flex-col gap-1.5">
              <div className="h-12 w-full rounded-md border" style={{ background: `var(${s.cssVar})` }} />
              <p className="text-sm font-medium">{s.name}</p>
              <code className="text-muted-foreground text-xs">{tokens[s.cssVar as keyof typeof tokens] ?? s.cssVar}</code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Border & Ring</GroupLabel>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {borderSwatches.map((s) => (
            <div key={s.name} className="flex flex-col gap-1.5">
              <div className="h-12 w-full rounded-md border" style={{ background: `var(${s.cssVar})` }} />
              <p className="text-sm font-medium">{s.name}</p>
              <code className="text-muted-foreground text-xs">{tokens[s.cssVar as keyof typeof tokens] ?? s.cssVar}</code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Semantic</GroupLabel>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {semanticColors.map((s) => (
            <div key={s.name} className="flex flex-col gap-1.5">
              <div className={`h-12 w-full rounded-md ${s.cls}`} />
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-medium">{s.name}</p>
              </div>
              <p className="text-muted-foreground text-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Chart</GroupLabel>
        <div className="grid grid-cols-5 gap-3">
          {chartColors.map((n) => (
            <div key={n} className="flex flex-col gap-1.5">
              <div
                className="h-12 w-full rounded-md"
                style={{ background: `var(--chart-${n})` }}
              />
              <p className="text-sm font-medium">Chart {n}</p>
              <code className="text-muted-foreground text-xs">--chart-{n}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Typography
───────────────────────────────────────────── */

const fontSizes = [
  { token: "xs", value: "12px", cls: "text-xs" },
  { token: "sm", value: "14px", cls: "text-sm" },
  { token: "base", value: "16px", cls: "text-base" },
  { token: "lg", value: "18px", cls: "text-lg" },
  { token: "xl", value: "20px", cls: "text-xl" },
  { token: "2xl", value: "24px", cls: "text-2xl" },
  { token: "3xl", value: "30px", cls: "text-3xl" },
  { token: "4xl", value: "36px", cls: "text-4xl" },
  { token: "5xl", value: "48px", cls: "text-5xl" },
];

const fontWeights = [
  { token: "Regular", value: "400", cls: "font-normal" },
  { token: "Medium", value: "500", cls: "font-medium" },
  { token: "Semibold", value: "600", cls: "font-semibold" },
  { token: "Bold", value: "700", cls: "font-bold" },
];

function TypographyTab() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <GroupLabel>Font Family</GroupLabel>
        <div className="flex flex-col gap-3">
          {[
            { label: "Sans", cls: "font-sans", sample: "The quick brown fox" },
            { label: "Serif", cls: "font-serif", sample: "The quick brown fox" },
            { label: "Mono", cls: "font-mono", sample: "const token = 'value'" },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-4">
              <Badge variant="outline" className="w-14 justify-center">{f.label}</Badge>
              <span className={`text-base ${f.cls}`}>{f.sample}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Font Size</GroupLabel>
        <div className="flex flex-col">
          {fontSizes.map((f) => (
            <div key={f.token} className="flex items-baseline gap-4 border-b py-2 last:border-0">
              <code className="text-muted-foreground w-12 shrink-0 text-xs">{f.token}</code>
              <code className="text-muted-foreground w-12 shrink-0 text-xs">{f.value}</code>
              <span className={`${f.cls} leading-none`}>Aa</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Font Weight</GroupLabel>
        <div className="flex flex-col gap-2">
          {fontWeights.map((w) => (
            <div key={w.token} className="flex items-center gap-4">
              <Badge variant="outline" className="w-24 justify-center text-xs">{w.token} {w.value}</Badge>
              <span className={`text-base ${w.cls}`}>The quick brown fox jumps over the lazy dog</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Line Height</GroupLabel>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Tight", cls: "leading-tight" },
            { label: "Normal", cls: "leading-normal" },
            { label: "Relaxed", cls: "leading-relaxed" },
          ].map((l) => (
            <Card key={l.label}>
              <CardHeader><CardTitle>{l.label}</CardTitle></CardHeader>
              <CardContent>
                <p className={`text-sm text-muted-foreground ${l.cls}`}>
                  The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Letter Spacing</GroupLabel>
        <div className="flex flex-col gap-3">
          {[
            { label: "Tight", cls: "tracking-tight" },
            { label: "Normal", cls: "tracking-normal" },
            { label: "Wide", cls: "tracking-wide" },
            { label: "Widest", cls: "tracking-widest" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-4">
              <Badge variant="outline" className="w-20 justify-center">{l.label}</Badge>
              <span className={`text-sm ${l.cls}`}>ABCDEFGHIJKLMNOP</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Spacing & Radius
───────────────────────────────────────────── */

const spacingScale = [2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96];
const radiusScale = [
  { token: "none", cls: "rounded-none", value: "0px" },
  { token: "xs", cls: "rounded-xs", value: "2px" },
  { token: "sm", cls: "rounded-sm", value: "4px" },
  { token: "md", cls: "rounded-md", value: "6px" },
  { token: "lg", cls: "rounded-lg", value: "8px" },
  { token: "xl", cls: "rounded-xl", value: "12px" },
  { token: "2xl", cls: "rounded-2xl", value: "16px" },
  { token: "full", cls: "rounded-full", value: "9999px" },
];

function SpacingTab() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <GroupLabel>Spacing Scale</GroupLabel>
        <div className="flex flex-col gap-2">
          {spacingScale.map((n) => (
            <div key={n} className="flex items-center gap-3">
              <code className="text-muted-foreground w-8 shrink-0 text-right text-xs">{n}</code>
              <code className="text-muted-foreground w-12 shrink-0 text-xs">{n}px</code>
              <div
                className="bg-primary h-4 rounded-sm"
                style={{ width: `${Math.min(n * 3, 400)}px` }}
              />
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Border Radius</GroupLabel>
        <div className="flex flex-wrap gap-6">
          {radiusScale.map((r) => (
            <div key={r.token} className="flex flex-col items-center gap-2">
              <div className={`size-14 border-2 border-primary bg-primary/10 ${r.cls}`} />
              <code className="text-xs">{r.token}</code>
              <code className="text-muted-foreground text-xs">{r.value}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Effects
───────────────────────────────────────────── */

const shadows = [
  { token: "XS", cls: "shadow-xs" },
  { token: "SM", cls: "shadow-sm" },
  { token: "MD", cls: "shadow-md" },
  { token: "LG", cls: "shadow-lg" },
  { token: "XL", cls: "shadow-xl" },
  { token: "2XL", cls: "shadow-2xl" },
  { token: "Inner", cls: "shadow-inner" },
];

const opacities = [0, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const durations = ["75ms", "150ms", "300ms", "500ms"];
const easings = ["Linear", "Ease In", "Ease Out", "Ease In Out"];
const elevations = [0, 1, 2, 3, 4, 5];

function EffectsTab() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <GroupLabel>Shadow</GroupLabel>
        <div className="flex flex-wrap gap-6">
          {shadows.map((s) => (
            <div key={s.token} className="flex flex-col items-center gap-2">
              <div className={`size-16 rounded-lg bg-card border ${s.cls}`} />
              <code className="text-xs">{s.token}</code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Opacity</GroupLabel>
        <div className="flex flex-wrap gap-2">
          {opacities.map((o) => (
            <div key={o} className="flex flex-col items-center gap-1.5">
              <div
                className="size-10 rounded-md bg-primary"
                style={{ opacity: o / 100 }}
              />
              <code className="text-muted-foreground text-xs">{o}%</code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Motion — Duration</GroupLabel>
        <div className="flex flex-col">
          {durations.map((d) => (
            <TokenRow key={d} name={d} value="animation duration">
              <Badge variant="outline">{d}</Badge>
            </TokenRow>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Motion — Easing</GroupLabel>
        <div className="flex flex-col">
          {easings.map((e) => (
            <TokenRow key={e} name={e}>
              <Badge variant="secondary">{e.toLowerCase().replace(/ /g, "-")}</Badge>
            </TokenRow>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Elevation Levels</GroupLabel>
        <div className="flex flex-wrap gap-4">
          {elevations.map((l) => (
            <div key={l} className="flex flex-col items-center gap-2">
              <div
                className="flex size-16 items-center justify-center rounded-lg bg-card border text-sm font-medium"
                style={{ boxShadow: `0 ${l * 2}px ${l * 4}px rgba(0,0,0,${l * 0.04})` }}
              >
                {l}
              </div>
              <code className="text-muted-foreground text-xs">Level {l}</code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Z-index Layers</GroupLabel>
        <div className="flex flex-col">
          {[
            ["Base", "0"],
            ["Dropdown", "50"],
            ["Sticky", "100"],
            ["Overlay", "200"],
            ["Modal", "300"],
            ["Popover", "400"],
            ["Tooltip", "500"],
            ["Toast", "600"],
          ].map(([label, value]) => (
            <TokenRow key={label} name={label} value={`z-index: ${value}`}>
              <Badge variant="outline" className="font-mono">{value}</Badge>
            </TokenRow>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Layout
───────────────────────────────────────────── */

function LayoutTab() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <GroupLabel>Breakpoints</GroupLabel>
        <div className="flex flex-col">
          {[
            ["Mobile", "320px", "sm"],
            ["Tablet", "768px", "md"],
            ["Laptop", "1024px", "lg"],
            ["Desktop", "1280px", "xl"],
            ["Wide", "1536px", "2xl"],
          ].map(([label, value, prefix]) => (
            <div key={label} className="flex items-center gap-4 border-b py-2.5 last:border-0">
              <code className="text-muted-foreground w-20 text-xs">{prefix}:</code>
              <span className="text-sm font-medium flex-1">{label}</span>
              <Badge variant="outline" className="font-mono">{value}</Badge>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Grid — Columns</GroupLabel>
        <div className="flex flex-col gap-2">
          {[2, 4, 6, 8, 12].map((cols) => (
            <div key={cols} className="flex items-center gap-3">
              <code className="text-muted-foreground w-6 text-right text-xs">{cols}</code>
              <div className={`grid flex-1 gap-1`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
                {Array.from({ length: cols }).map((_, i) => (
                  <div key={i} className="bg-primary/20 h-5 rounded-sm" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Grid — Gutter</GroupLabel>
        <div className="flex flex-col gap-3">
          {[8, 12, 16, 24, 32].map((g) => (
            <div key={g} className="flex items-center gap-3">
              <code className="text-muted-foreground w-6 text-right text-xs">{g}</code>
              <div className="flex flex-1" style={{ gap: `${g}px` }}>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-primary/20 h-5 flex-1 rounded-sm" />
                ))}
              </div>
              <code className="text-muted-foreground text-xs">{g}px</code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Layout — Component Dimensions</GroupLabel>
        <div className="flex flex-col">
          {[
            ["Sidebar expanded", "16rem (256px)"],
            ["Sidebar collapsed", "3rem (48px)"],
            ["Navbar height", "56px"],
            ["Header height", "56px"],
            ["Footer height", "64px"],
          ].map(([label, value]) => (
            <TokenRow key={label} name={label} value="">
              <Badge variant="secondary" className="font-mono text-xs">{value}</Badge>
            </TokenRow>
          ))}
        </div>
      </div>

      <div>
        <GroupLabel>Icon Sizes</GroupLabel>
        <div className="flex flex-wrap items-end gap-6">
          {[12, 16, 20, 24, 28, 32, 40, 48].map((size) => (
            <div key={size} className="flex flex-col items-center gap-1.5">
              <div
                className="bg-foreground rounded-sm"
                style={{ width: size, height: size }}
              />
              <code className="text-muted-foreground text-xs">{size}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Component Tokens
───────────────────────────────────────────── */

const componentTokens: { component: string; tokens: [string, string][] }[] = [
  {
    component: "Button",
    tokens: [["Height", "36px (h-9)"], ["Radius", "rounded-md"], ["Padding X", "px-4"], ["Gap", "gap-2"]],
  },
  {
    component: "Input",
    tokens: [["Height", "36px (h-9)"], ["Radius", "rounded-md"], ["Padding X", "px-3"]],
  },
  {
    component: "Card",
    tokens: [["Radius", "rounded-xl"], ["Padding", "p-6"], ["Gap", "gap-6"]],
  },
  {
    component: "Dialog",
    tokens: [["Max Width", "sm:max-w-lg"], ["Radius", "rounded-lg"], ["Padding", "p-6"]],
  },
  {
    component: "Sheet",
    tokens: [["Width (right/left)", "w-3/4 sm:max-w-sm"], ["Border", "border-l / border-r"]],
  },
  {
    component: "Badge",
    tokens: [["Height", "h-auto (py-0.5)"], ["Radius", "rounded-md"], ["Padding X", "px-2"]],
  },
  {
    component: "Avatar",
    tokens: [
      ["XS", "size-6"], ["SM", "size-8"], ["MD", "size-10 (default)"],
      ["LG", "size-14"], ["XL", "size-20"],
    ],
  },
  {
    component: "Table",
    tokens: [["Header height", "h-10"], ["Cell padding", "p-2"], ["Row border", "border-b"]],
  },
];

function ComponentTokensTab() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {componentTokens.map((c) => (
        <Card key={c.component}>
          <CardHeader className="pb-0">
            <CardTitle className="text-sm font-semibold">{c.component}</CardTitle>
          </CardHeader>
          <CardContent className="pt-3">
            <div className="flex flex-col">
              {c.tokens.map(([token, value]) => (
                <TokenRow key={token} name={token}>
                  <code className="text-muted-foreground text-xs">{value}</code>
                </TokenRow>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Root
───────────────────────────────────────────── */

export function DesignTokenShowcase() {
  return (
    <Tabs defaultValue="color">
      <TabsList className="mb-6">
        <TabsTrigger value="color">Color</TabsTrigger>
        <TabsTrigger value="typography">Typography</TabsTrigger>
        <TabsTrigger value="spacing">Spacing & Radius</TabsTrigger>
        <TabsTrigger value="effects">Effects</TabsTrigger>
        <TabsTrigger value="layout">Layout & Grid</TabsTrigger>
        <TabsTrigger value="component">Component Tokens</TabsTrigger>
      </TabsList>

      <TabsContent value="color"><ColorTab /></TabsContent>
      <TabsContent value="typography"><TypographyTab /></TabsContent>
      <TabsContent value="spacing"><SpacingTab /></TabsContent>
      <TabsContent value="effects"><EffectsTab /></TabsContent>
      <TabsContent value="layout"><LayoutTab /></TabsContent>
      <TabsContent value="component"><ComponentTokensTab /></TabsContent>
    </Tabs>
  );
}
