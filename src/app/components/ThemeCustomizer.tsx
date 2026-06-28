import { useState } from "react";
import { Wand2Icon, RotateCcwIcon, CopyIcon, CheckIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import {
  Sheet, SheetTrigger, SheetContent,
  SheetHeader, SheetTitle, SheetDescription,
} from "./ui/sheet";
import {
  useTheme, PRESETS, DEFAULT_TOKENS,
  type TokenKey, type TokenMap,
} from "../context/ThemeContext";

/* ─────────────────────────────────────────────
   Color token row
───────────────────────────────────────────── */
function ColorRow({ label, tokenKey }: { label: string; tokenKey: TokenKey }) {
  const { tokens, setToken } = useTheme();
  const value = tokens[tokenKey];
  const isColor = !tokenKey.includes("radius");

  return (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <span className="text-sm">{label}</span>
      <div className="flex items-center gap-2">
        <code className="text-muted-foreground text-xs">{value}</code>
        {isColor && (
          <label className="relative cursor-pointer">
            <div
              className="size-7 rounded-md border shadow-xs transition-transform hover:scale-110"
              style={{ background: value }}
            />
            <input
              type="color"
              value={value.startsWith("#") ? value : "#888888"}
              onChange={(e) => setToken(tokenKey, e.target.value)}
              className="absolute inset-0 cursor-pointer opacity-0"
              title={`Edit ${label}`}
            />
          </label>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Radius slider
───────────────────────────────────────────── */
const radiusOptions = [
  { label: "None", value: "0rem" },
  { label: "XS", value: "0.25rem" },
  { label: "SM", value: "0.375rem" },
  { label: "MD", value: "0.5rem" },
  { label: "LG", value: "0.625rem" },
  { label: "XL", value: "0.75rem" },
  { label: "2XL", value: "1rem" },
];

function RadiusRow() {
  const { tokens, setToken } = useTheme();
  const current = tokens["--radius"];

  return (
    <div className="flex flex-col gap-2 py-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm">Border Radius</span>
        <code className="text-muted-foreground text-xs">{current}</code>
      </div>
      <div className="flex gap-1.5">
        {radiusOptions.map((r) => (
          <button
            key={r.value}
            onClick={() => setToken("--radius", r.value)}
            title={r.label}
            className="flex flex-col items-center gap-1 focus:outline-none"
          >
            <div
              className={`size-7 border-2 transition-all ${
                current === r.value
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-muted-foreground"
              }`}
              style={{ borderRadius: r.value }}
            />
            <span className="text-muted-foreground text-[10px]">{r.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Copy CSS button
───────────────────────────────────────────── */
function CopyCSS() {
  const { tokens } = useTheme();
  const [copied, setCopied] = useState(false);

  function generateCSS(map: TokenMap): string {
    const lines = Object.entries(map)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join("\n");
    return `:root {\n${lines}\n}`;
  }

  function handleCopy() {
    navigator.clipboard.writeText(generateCSS(tokens));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Button variant="outline" size="sm" className="w-full" onClick={handleCopy}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? "Copied!" : "Copy CSS Variables"}
    </Button>
  );
}

/* ─────────────────────────────────────────────
   Token group
───────────────────────────────────────────── */
function TokenGroup({ title, rows }: { title: string; rows: { label: string; key: TokenKey }[] }) {
  return (
    <div className="flex flex-col">
      <p className="text-muted-foreground mb-1 text-xs uppercase tracking-widest">{title}</p>
      <div className="divide-y">
        {rows.map((r) => <ColorRow key={r.key} label={r.label} tokenKey={r.key} />)}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main customizer
───────────────────────────────────────────── */
export function ThemeCustomizer() {
  const { applyPreset, resetTokens, tokens } = useTheme();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          <Wand2Icon />
          Customize
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="flex w-80 flex-col gap-0 overflow-y-auto p-0">
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle>Theme Customizer</SheetTitle>
          <SheetDescription>
            Edit design tokens — changes apply live to all components.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-5 overflow-y-auto px-5 py-5">
          {/* Presets */}
          <div className="flex flex-col gap-2">
            <p className="text-muted-foreground text-xs uppercase tracking-widest">Presets</p>
            <div className="grid grid-cols-3 gap-2">
              {PRESETS.map((preset) => {
                const primary = preset.tokens["--primary"] ?? DEFAULT_TOKENS["--primary"];
                const bg = preset.tokens["--background"] ?? DEFAULT_TOKENS["--background"];
                const isActive = tokens["--primary"] === primary;
                return (
                  <button
                    key={preset.name}
                    onClick={() => applyPreset(preset)}
                    className={`flex flex-col items-center gap-1.5 rounded-lg border-2 p-2 transition-all hover:scale-105 focus:outline-none ${
                      isActive ? "border-primary" : "border-border"
                    }`}
                  >
                    <div className="flex gap-1">
                      <div className="size-4 rounded-full border" style={{ background: bg }} />
                      <div className="size-4 rounded-full" style={{ background: primary }} />
                    </div>
                    <span className="text-[11px] font-medium">{preset.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Separator />

          {/* Brand */}
          <TokenGroup
            title="Brand"
            rows={[
              { label: "Primary", key: "--primary" },
              { label: "Primary Foreground", key: "--primary-foreground" },
              { label: "Destructive", key: "--destructive" },
              { label: "Destructive Foreground", key: "--destructive-foreground" },
            ]}
          />

          <Separator />

          {/* Surface */}
          <TokenGroup
            title="Surface"
            rows={[
              { label: "Background", key: "--background" },
              { label: "Foreground", key: "--foreground" },
              { label: "Card", key: "--card" },
              { label: "Card Foreground", key: "--card-foreground" },
            ]}
          />

          <Separator />

          {/* Neutral */}
          <TokenGroup
            title="Neutral"
            rows={[
              { label: "Secondary", key: "--secondary" },
              { label: "Secondary Foreground", key: "--secondary-foreground" },
              { label: "Muted", key: "--muted" },
              { label: "Muted Foreground", key: "--muted-foreground" },
              { label: "Accent", key: "--accent" },
              { label: "Accent Foreground", key: "--accent-foreground" },
            ]}
          />

          <Separator />

          {/* Border & Ring */}
          <TokenGroup
            title="Border & Ring"
            rows={[
              { label: "Border", key: "--border" },
              { label: "Ring", key: "--ring" },
            ]}
          />

          <Separator />

          {/* Radius */}
          <RadiusRow />

          <Separator />

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <CopyCSS />
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-muted-foreground"
              onClick={resetTokens}
            >
              <RotateCcwIcon />
              Reset to defaults
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
