# Setup — @make-kits/shadcn-ds

## 1. Install

```bash
pnpm add @make-kits/shadcn-ds
```

## 2. Import styles

Add to your root CSS file (e.g. `src/styles/globals.css`):

```css
@import "tailwindcss";
@import "@make-kits/shadcn-ds/styles";
```

The styles file injects all CSS custom properties (color tokens, radius, shadows) in `:root` and `.dark`.

## 3. Path alias

Add `@` alias so imports resolve correctly:

```ts
// vite.config.ts
import path from "path";
export default {
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
};
```

## 4. Wrap with ThemeProvider (optional — only if using Theme Customizer)

```tsx
// src/app/App.tsx
import { ThemeProvider } from "@make-kits/shadcn-ds";

export default function App() {
  return (
    <ThemeProvider>
      {/* your app */}
    </ThemeProvider>
  );
}
```

## 5. Verify installed components

```tsx
import { Button }  from "@make-kits/shadcn-ds/button";
import { Card }    from "@make-kits/shadcn-ds/card";
import { Input }   from "@make-kits/shadcn-ds/input";

<Button variant="default">Hello Kit</Button>
```

## Peer dependencies required

| Package | Version |
|---------|---------|
| react | ≥ 18 |
| tailwindcss | ≥ 4 |
| lucide-react | ≥ 0.400 |

---

After setup, read **Guidelines.md** for the full component catalog and usage rules.
