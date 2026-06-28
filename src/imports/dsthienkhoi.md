# Thiên Khôi Group — Design System

> **Nguồn gốc token (provenance):** Trích từ nhận diện hiển thị tại [thienkhoi.com](https://thienkhoi.com/). Trang là ứng dụng **Next.js**, CSS đã biên dịch/hash nên không đọc trực tiếp được biến gốc. Vì vậy: màu **đỏ thương hiệu** được xác minh qua logo/app-icon; các giá trị **neutral, font, shadow, motion** là **đề xuất best-fit** theo phong cách quan sát được và cần đối chiếu với brand guideline chính thức để chốt. Không có giá trị nào bị "bịa làm placeholder" — những chỗ không quan sát được đều được ghi chú.

---

## 1. Brand Voice

Bề mặt chủ đạo là **trắng** (`canvas`) — sạch, doanh nghiệp, để nhiếp ảnh tư liệu khổ lớn (đời sống môi giới, sự kiện) làm nhân vật chính. Chữ tít dùng sans đậm, nén nhẹ, tracking âm (`display-xl/lg`) tạo cảm giác công nghệ–hiện đại; thân bài giãn thoáng `line-height 1.7` cho tiếng Việt dấu phụ dễ đọc. **Đỏ Thiên Khôi** (`primary`) là điểm nhấn thương hiệu *duy nhất* — chỉ dành cho CTA, số liệu nhấn mạnh và các từ khoá then chốt; không dùng đỏ để trang trí nền diện rộng. Mỗi khối nội dung mở đầu bằng **eyebrow IN HOA giãn chữ** (TẦM NHÌN · SỨ MỆNH · GIÁ TRỊ CỐT LÕI) rồi tới tiêu đề lớn, theo lối kể chuyện có đánh số (01 · 02 · 03). Nhịp điệu được bẻ gãy đúng một lần bằng dải chữ chạy "THIÊN KHÔI GROUP//" — chi tiết động đặc trưng. Độ nâng (elevation) tiết chế: phân tách bằng `hairline` 1px và đổi nền `canvas`↔`surface-1`, bóng chỉ xuất hiện ở thẻ nổi và CTA.

---

## 2. Color

### 2.1 Brand & semantic

| Token | Value | Vai trò |
|---|---|---|
| `primary` | `#da1f26` | Đỏ Thiên Khôi — CTA, nhấn mạnh, liên kết quan trọng |
| `primary-hover` | `#b81a20` | Trạng thái hover của primary |
| `primary-press` | `#8f1318` | Trạng thái nhấn |
| `primary-tint` | `#fdecec` | Nền đỏ nhạt cho badge/highlight |
| `on-primary` | `#ffffff` | Chữ/icon trên nền đỏ |
| `canvas` | `#ffffff` | Nền trang |
| `surface-1` | `#f7f7f8` | Nền khối/thẻ nhẹ |
| `surface-2` | `#edeef0` | Nền nâng phụ |
| `surface-inverse` | `#16181d` | Khối tối / footer / nền scrim |
| `ink` | `#16181d` | Chữ chính |
| `ink-muted` | `#4d525b` | Chữ phụ, mô tả |
| `ink-subtle` | `#9aa0a9` | Caption, disabled |
| `on-inverse` | `#ffffff` | Chữ trên nền tối |
| `hairline` | `rgba(22,24,29,0.10)` | Viền/đường kẻ 1px |
| `hairline-strong` | `rgba(22,24,29,0.18)` | Viền input/đường kẻ đậm |

### 2.2 Neutral scale
`50 #f7f7f8` · `100 #edeef0` · `200 #dddfe3` · `300 #c3c7cd` · `400 #9aa0a9` · `500 #6e747e` · `600 #4d525b` · `700 #343840` · `800 #22252b` · `900 #16181d`

### 2.3 System semantics (utility)
`success #1f9d55` · `warning #e8a317` · `error #d32029` · `info #2b6cb0` — dùng cho form/alert, **không** thuộc nhận diện thương hiệu.

### 2.4 Gradients
- `gradient-scrim`: `linear-gradient(180deg, rgba(22,24,29,0) 0%, rgba(22,24,29,0.72) 100%)` — phủ đáy ảnh để chữ trắng đọc rõ.
- `gradient-primary`: `linear-gradient(135deg, #da1f26 0%, #8f1318 100%)` — tuỳ chọn cho khối nổi bật.

---

## 3. Typography

**Họ chữ:** `--font-sans: "Be Vietnam Pro", "Inter", system-ui, sans-serif`. *Be Vietnam Pro* được chọn vì hỗ trợ dấu tiếng Việt tốt và khớp phong cách hình học hiện đại của site; **font thương hiệu gốc không trích được từ CSS** — đây là khuyến nghị thay thế (cùng nhóm: *Inter*, *Montserrat*).

| Token | Size | Weight | Line-height | Letter-spacing | Dùng cho |
|---|---|---|---|---|---|
| `display-xl` | clamp(44→88px) | 800 | 1.04 | -0.02em | Tít hero |
| `display-lg` | clamp(36→60px) | 800 | 1.08 | -0.015em | Tiêu đề section |
| `headline` | 28px | 700 | 1.2 | — | Tiêu đề thẻ/khối |
| `title` | 20px | 600 | 1.3 | — | Tiêu đề phụ |
| `body-lg` | 18px | 400 | 1.7 | — | Đoạn dẫn |
| `body` | 16px | 400 | 1.7 | — | Thân bài |
| `body-sm` | 14px | 400 | 1.6 | — | Chữ nhỏ |
| `caption` | 13px | 500 | 1.5 | — | Chú thích |
| `eyebrow` | 13px | 600 | 1 | 0.14em · UPPERCASE | Nhãn mở khối |
| `micro` | 12px | 500 | — | — | Meta, nhãn nhỏ |

> **Lưu ý dấu tiếng Việt:** giữ `line-height ≥ 1.6` cho body và `≥ 1.04` cho tít để dấu thanh không chạm dòng trên.

---

## 4. Spacing, Layout & Radius

- **Base unit:** 4px. Thang: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 120.
- **Khoảng cách section:** `--section-y: clamp(64px, 10vw, 120px)`.
- **Container:** max `1200px`; cột đọc `720px`; gutter `clamp(20px, 4vw, 32px)`.
- **Radius:** `sm 6px` · `md 10px` · `lg 16px` · `xl 24px` · `pill 9999rem` · `full 9999px`. CTA chính dùng **pill**; thẻ dùng **lg/xl**.

---

## 5. Elevation & Motion

**Shadows (thang chuẩn hoá — đề xuất, không đo được từ CSS):**
- `shadow-sm` `0 1px 2px rgba(22,24,29,0.06)` — nâng nhẹ.
- `shadow-md` `0 4px 16px rgba(22,24,29,0.08)` — thẻ.
- `shadow-lg` `0 12px 32px rgba(22,24,29,0.12)` — overlay/modal.
- `shadow-primary` `0 8px 24px rgba(218,31,38,0.30)` — quầng CTA đỏ (tuỳ chọn).

**Motion:** duration `fast 150ms · base 250ms · slow 400ms`; easing `standard cubic-bezier(0.4,0,0.2,1)`, `out (0,0,0.2,1)`, `emphasized (0.2,0,0,1)`. Tôn trọng `prefers-reduced-motion` (đặt duration = 0).

---

## 6. Components

### Primary Button
**Role:** CTA chính ("Liên hệ hợp tác").
- background: `{color.primary}` (#da1f26); color: `{color.on-primary}` (#fff)
- border-radius: `{radius.pill}`; padding: 14px 28px; font: 16px/600
- hover: background `{color.primary-hover}`; shadow `{shadow-primary}`
- active: transform `scale(0.98)`; background `{color.primary-press}`
- focus-visible: outline 2px `{color.primary}` offset 2px

### Secondary / Outline Button
**Role:** Hành động phụ ("Tìm hiểu thêm").
- background: transparent; color: `{color.ink}`; border: 1px `{color.hairline-strong}`
- border-radius: `{radius.pill}`; padding: 14px 28px; font: 16px/600
- hover: border-color `{color.ink}`; background `{color.surface-1}`

### Eyebrow Label
- font: `{typography.eyebrow}`; color: `{color.primary}`; uppercase; letter-spacing 0.14em
- thường đứng trên `display-lg` của mỗi section.

### Stat Block (bộ đếm "0 …")
- số: `{typography.display-lg}` weight 800, color `{color.ink}` (số đếm), nhãn `{color.ink-muted}` body-sm
- dùng cho 4 chỉ số: Trụ sở/Chi nhánh · Đại lý · Nhà Môi giới · Dữ liệu BĐS xác thực.

### Member-brand Card
**Role:** thẻ thương hiệu thành viên (Real Estate, Invest, CDC, Tech…).
- background: `{color.surface-1}` hoặc ảnh + `gradient-scrim`; radius `{radius.xl}`; padding 24–32px
- title `{typography.title}` `{color.ink}` (hoặc on-inverse nếu nền ảnh); desc body-sm `{color.ink-muted}`
- hover: shadow `{shadow-md}`; transform translateY(-4px); transition base/standard

### Value Card (ảnh + tiêu đề + mô tả)
- ảnh bo `{radius.lg}`; tiêu đề `{typography.headline}`; mô tả `body` `{color.ink-muted}`
- viền `{color.hairline}` hoặc shadow-sm; gap nội dung `{space.4}`.

### Input (form liên hệ)
- background `{color.canvas}`; border 1px `{color.hairline-strong}`; radius `{radius.md}`; padding 12px 16px
- focus: border-color `{color.primary}`; ring 3px `{color.primary-tint}`
- error: border-color `{color.error}`.

### Footer
- background `{color.surface-inverse}`; chữ `{color.on-inverse}`; liên kết `{color.ink-subtle}` → hover `#fff`
- chia cột: Về Thiên Khôi · Thương hiệu thành viên · Trụ sở · Social.

---

## 7. Responsive & Compatibility

- **Breakpoints (Tailwind):** `sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536`. Thiết kế **mobile-first**.
- Tít/section dùng `clamp()` → co giãn mượt, không cần nhiều media query.
- Lưới: 1 cột (mobile) → 2 cột (md) → 3–4 cột (lg) cho thẻ thương hiệu/giá trị.
- **Cross-browser:** font-stack có `system-ui` fallback; thêm `-webkit-text-size-adjust`; dùng logical layout (flex/grid) và `gap`; hình ảnh `object-fit: cover`. Tránh thuộc tính chỉ-1-trình-duyệt; nếu dùng `backdrop-filter` phải có nền dự phòng.
- **Accessibility:** tương phản chữ/nền ≥ WCAG AA (ink trên canvas, on-primary trên primary); `:focus-visible` rõ ràng; tôn trọng `prefers-reduced-motion`.

---

## 8. Do's / Don'ts

**Do**
- Chỉ dùng `primary` (#da1f26) cho CTA, nhấn mạnh và liên kết then chốt — giữ đỏ là điểm nhấn hiếm để nó "đắt".
- Mở mỗi section bằng `eyebrow` IN HOA `color.primary` rồi tới `display-lg` — đúng nhịp kể chuyện của brand.
- Phân tách khối bằng `hairline` + đổi nền `canvas`↔`surface-1`; chỉ dùng `shadow-md` cho thẻ thực sự nổi.
- Phủ `gradient-scrim` lên ảnh tư liệu khi đặt chữ trắng để đạt tương phản AA.
- Giữ `line-height` body ≥ 1.6 để dấu tiếng Việt không chạm dòng.

**Don't**
- Đừng tô đỏ `primary` lên mảng nền lớn — sẽ hạ giá trị điểm nhấn và gây chói.
- Đừng dùng `display-xl` cho nhiều hơn một tiêu đề mỗi màn — chỉ dành cho hero.
- Đừng đặt chữ `ink` lên ảnh chưa phủ scrim (rủi ro tương phản).
- Đừng trộn `success/warning/info` vào ngữ cảnh thương hiệu — chúng chỉ là semantic tiện ích cho form/alert.
- Đừng thay font tuỳ tiện sang serif/script — hệ thống là một họ sans duy nhất.

---

*Bộ tài liệu đi kèm:* `tokens.json` (DTCG) · `variables.css` · `theme.css` (Tailwind v4) · `preview.html` (style guide trực quan, responsive).


---

# PHỤ LỤC — MÃ NGUỒN TOKEN (gộp trong 1 file)

> Mỗi block dưới đây là một file độc lập. Tách ra khi triển khai: `variables.css`, `theme.css`, `tokens.json`, `preview.html`.

## A. variables.css — CSS Custom Properties

```css
/* ============================================================
   THIÊN KHÔI GROUP — Design Tokens (CSS Custom Properties)
   Derived from thienkhoi.com visible brand identity.
   Secondary hex/fonts are best-fit recommendations — confirm
   against the official brand guideline.
   ============================================================ */

:root {
  /* ---------- Neutral scale ---------- */
  --neutral-0:   #ffffff;
  --neutral-50:  #f7f7f8;
  --neutral-100: #edeef0;
  --neutral-200: #dddfe3;
  --neutral-300: #c3c7cd;
  --neutral-400: #9aa0a9;
  --neutral-500: #6e747e;
  --neutral-600: #4d525b;
  --neutral-700: #343840;
  --neutral-800: #22252b;
  --neutral-900: #16181d;

  /* ---------- Brand red (primary) ---------- */
  --tk-red-50:  #fdecec;
  --tk-red-100: #fbd5d6;
  --tk-red-500: #da1f26;  /* brand primary */
  --tk-red-600: #b81a20;  /* hover */
  --tk-red-700: #8f1318;  /* pressed */

  /* ---------- Semantic surfaces & ink ---------- */
  --color-canvas:          var(--neutral-0);
  --color-surface-1:       var(--neutral-50);
  --color-surface-2:       var(--neutral-100);
  --color-surface-inverse: var(--neutral-900);
  --color-ink:             var(--neutral-900);
  --color-ink-muted:       var(--neutral-600);
  --color-ink-subtle:      var(--neutral-400);
  --color-on-inverse:      var(--neutral-0);
  --color-hairline:        rgba(22, 24, 29, 0.10);
  --color-hairline-strong: rgba(22, 24, 29, 0.18);

  /* ---------- Brand semantic ---------- */
  --color-primary:        var(--tk-red-500);
  --color-primary-hover:  var(--tk-red-600);
  --color-primary-press:  var(--tk-red-700);
  --color-primary-tint:   var(--tk-red-50);
  --color-on-primary:     #ffffff;

  /* ---------- System semantics (utility) ---------- */
  --color-success: #1f9d55;
  --color-warning: #e8a317;
  --color-error:   #d32029;
  --color-info:    #2b6cb0;

  /* ---------- Gradients ---------- */
  --gradient-scrim: linear-gradient(180deg, rgba(22,24,29,0) 0%, rgba(22,24,29,0.72) 100%);
  --gradient-primary: linear-gradient(135deg, #da1f26 0%, #8f1318 100%);

  /* ---------- Typography ---------- */
  --font-sans: "Be Vietnam Pro", "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;

  --text-display-xl: clamp(2.75rem, 6vw, 5.5rem);   /* 44 → 88 */
  --leading-display-xl: 1.04;  --tracking-display-xl: -0.02em;
  --text-display-lg: clamp(2.25rem, 4.5vw, 3.75rem); /* 36 → 60 */
  --leading-display-lg: 1.08;  --tracking-display-lg: -0.015em;
  --text-headline: 1.75rem;    --leading-headline: 1.2;
  --text-title:    1.25rem;    --leading-title: 1.3;
  --text-body-lg:  1.125rem;   --leading-body-lg: 1.7;
  --text-body:     1rem;       --leading-body: 1.7;
  --text-body-sm:  0.875rem;   --leading-body-sm: 1.6;
  --text-caption:  0.8125rem;  --leading-caption: 1.5;
  --text-eyebrow:  0.8125rem;  --tracking-eyebrow: 0.14em;
  --text-micro:    0.75rem;

  --weight-light: 300; --weight-regular: 400; --weight-medium: 500;
  --weight-semibold: 600; --weight-bold: 700; --weight-extrabold: 800;

  /* ---------- Spacing (base 4px) ---------- */
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 0.75rem;
  --space-4: 1rem;     --space-5: 1.25rem; --space-6: 1.5rem;
  --space-8: 2rem;     --space-10: 2.5rem; --space-12: 3rem;
  --space-16: 4rem;    --space-20: 5rem;   --space-24: 6rem;
  --space-30: 7.5rem;
  --section-y: clamp(4rem, 10vw, 7.5rem);

  /* ---------- Layout ---------- */
  --container-max: 75rem;   /* 1200px */
  --content-max:   45rem;   /* 720px  */
  --gutter: clamp(1.25rem, 4vw, 2rem);

  /* ---------- Radius ---------- */
  --radius-sm: 0.375rem; --radius-md: 0.625rem; --radius-lg: 1rem;
  --radius-xl: 1.5rem;   --radius-pill: 624.9375rem; --radius-full: 9999px;

  /* ---------- Elevation (standardized recommendation) ---------- */
  --shadow-sm: 0 1px 2px rgba(22,24,29,0.06);
  --shadow-md: 0 4px 16px rgba(22,24,29,0.08);
  --shadow-lg: 0 12px 32px rgba(22,24,29,0.12);
  --shadow-primary: 0 8px 24px rgba(218,31,38,0.30);

  /* ---------- Motion ---------- */
  --duration-fast: 150ms; --duration-base: 250ms; --duration-slow: 400ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-emphasized: cubic-bezier(0.2, 0, 0, 1);

  /* ---------- Breakpoints (reference; Tailwind defaults) ---------- */
  --bp-sm: 40rem; --bp-md: 48rem; --bp-lg: 64rem; --bp-xl: 80rem; --bp-2xl: 96rem;
}

@media (prefers-reduced-motion: reduce) {
  :root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; }
}
```

## B. theme.css — Tailwind CSS v4 (@theme)

```css
/* ============================================================
   THIÊN KHÔI GROUP — Tailwind CSS v4 theme
   Usage:  @import "tailwindcss";  @import "./theme.css";
   Generates utilities like bg-primary, text-ink, rounded-pill,
   shadow-md, font-sans, text-display-xl, etc.
   ============================================================ */

@import "tailwindcss";

@theme {
  /* ---------- Colors ---------- */
  --color-canvas: #ffffff;
  --color-surface-1: #f7f7f8;
  --color-surface-2: #edeef0;
  --color-surface-inverse: #16181d;

  --color-ink: #16181d;
  --color-ink-muted: #4d525b;
  --color-ink-subtle: #9aa0a9;
  --color-on-inverse: #ffffff;

  --color-hairline: rgba(22, 24, 29, 0.10);
  --color-hairline-strong: rgba(22, 24, 29, 0.18);

  --color-primary: #da1f26;
  --color-primary-hover: #b81a20;
  --color-primary-press: #8f1318;
  --color-primary-tint: #fdecec;
  --color-on-primary: #ffffff;

  --color-neutral-50: #f7f7f8;
  --color-neutral-100: #edeef0;
  --color-neutral-200: #dddfe3;
  --color-neutral-300: #c3c7cd;
  --color-neutral-400: #9aa0a9;
  --color-neutral-500: #6e747e;
  --color-neutral-600: #4d525b;
  --color-neutral-700: #343840;
  --color-neutral-800: #22252b;
  --color-neutral-900: #16181d;

  --color-success: #1f9d55;
  --color-warning: #e8a317;
  --color-error: #d32029;
  --color-info: #2b6cb0;

  /* ---------- Font family ---------- */
  --font-sans: "Be Vietnam Pro", "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;

  /* ---------- Type scale (size + line-height + tracking + weight) ---------- */
  --text-display-xl: clamp(2.75rem, 6vw, 5.5rem);
  --text-display-xl--line-height: 1.04;
  --text-display-xl--letter-spacing: -0.02em;
  --text-display-xl--font-weight: 800;

  --text-display-lg: clamp(2.25rem, 4.5vw, 3.75rem);
  --text-display-lg--line-height: 1.08;
  --text-display-lg--letter-spacing: -0.015em;
  --text-display-lg--font-weight: 800;

  --text-headline: 1.75rem;
  --text-headline--line-height: 1.2;
  --text-headline--font-weight: 700;

  --text-title: 1.25rem;
  --text-title--line-height: 1.3;
  --text-title--font-weight: 600;

  --text-body-lg: 1.125rem;
  --text-body-lg--line-height: 1.7;

  --text-body: 1rem;
  --text-body--line-height: 1.7;

  --text-body-sm: 0.875rem;
  --text-body-sm--line-height: 1.6;

  --text-caption: 0.8125rem;
  --text-caption--line-height: 1.5;

  --text-eyebrow: 0.8125rem;
  --text-eyebrow--line-height: 1;
  --text-eyebrow--letter-spacing: 0.14em;
  --text-eyebrow--font-weight: 600;

  --text-micro: 0.75rem;

  /* ---------- Radius ---------- */
  --radius-sm: 0.375rem;
  --radius-md: 0.625rem;
  --radius-lg: 1rem;
  --radius-xl: 1.5rem;
  --radius-pill: 624.9375rem;

  /* ---------- Shadows ---------- */
  --shadow-sm: 0 1px 2px rgba(22,24,29,0.06);
  --shadow-md: 0 4px 16px rgba(22,24,29,0.08);
  --shadow-lg: 0 12px 32px rgba(22,24,29,0.12);
  --shadow-primary: 0 8px 24px rgba(218,31,38,0.30);

  /* ---------- Easing ---------- */
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-emphasized: cubic-bezier(0.2, 0, 0, 1);

  /* ---------- Breakpoints (Tailwind defaults, explicit) ---------- */
  --breakpoint-sm: 40rem;
  --breakpoint-md: 48rem;
  --breakpoint-lg: 64rem;
  --breakpoint-xl: 80rem;
  --breakpoint-2xl: 96rem;
}

/* Optional base layer: brand defaults */
@layer base {
  html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
  body {
    font-family: var(--font-sans);
    color: var(--color-ink);
    background: var(--color-canvas);
    -webkit-font-smoothing: antialiased;
  }
  ::selection { background: var(--color-primary); color: #fff; }
  :focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
}
```

## C. tokens.json — DTCG

```json
{
  "$schema": "https://design-tokens.org/schema.json",
  "$description": "Thiên Khôi Group design tokens — derived from thienkhoi.com visible brand identity. Secondary values are best-fit recommendations; confirm against the official brand guideline.",
  "color": {
    "$type": "color",
    "canvas":          { "$value": "#ffffff", "$description": "Page background (light, brand-dominant)" },
    "surface-1":       { "$value": "#f7f7f8", "$description": "Subtle section / card background" },
    "surface-2":       { "$value": "#edeef0", "$description": "Alternate raised surface" },
    "surface-inverse": { "$value": "#16181d", "$description": "Dark sections / footer / scrim base" },
    "ink":             { "$value": "#16181d", "$description": "Primary text" },
    "ink-muted":       { "$value": "#4d525b", "$description": "Secondary text, descriptions" },
    "ink-subtle":      { "$value": "#9aa0a9", "$description": "Captions, disabled" },
    "on-inverse":      { "$value": "#ffffff", "$description": "Text on dark surfaces" },
    "hairline":        { "$value": "rgba(22,24,29,0.10)", "$description": "1px dividers / borders" },
    "hairline-strong": { "$value": "rgba(22,24,29,0.18)", "$description": "Stronger dividers, inputs" },
    "primary":         { "$value": "#da1f26", "$description": "Thiên Khôi brand red — CTAs, emphasis" },
    "primary-hover":   { "$value": "#b81a20", "$description": "Primary hover" },
    "primary-press":   { "$value": "#8f1318", "$description": "Primary pressed" },
    "primary-tint":    { "$value": "#fdecec", "$description": "Light red background for badges/highlights" },
    "on-primary":      { "$value": "#ffffff", "$description": "Text/icon on primary red" },
    "success":         { "$value": "#1f9d55", "$description": "System success" },
    "warning":         { "$value": "#e8a317", "$description": "System warning" },
    "error":           { "$value": "#d32029", "$description": "System error (brand-aligned red)" },
    "info":            { "$value": "#2b6cb0", "$description": "System info" }
  },
  "gradient": {
    "$type": "gradient",
    "scrim":   { "$value": "linear-gradient(180deg, rgba(22,24,29,0) 0%, rgba(22,24,29,0.72) 100%)", "$description": "Bottom scrim over documentary photography" },
    "primary": { "$value": "linear-gradient(135deg, #da1f26 0%, #8f1318 100%)", "$description": "Optional brand gradient for feature blocks" }
  },
  "fontFamily": {
    "$type": "fontFamily",
    "sans": { "$value": ["Be Vietnam Pro", "Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"], "$description": "Recommended Vietnamese-native sans; brand font not CSS-extractable" }
  },
  "typography": {
    "$type": "typography",
    "display-xl": { "$value": { "fontFamily": "{fontFamily.sans}", "fontSize": "clamp(2.75rem,6vw,5.5rem)", "fontWeight": 800, "lineHeight": 1.04, "letterSpacing": "-0.02em" }, "$description": "Hero headline" },
    "display-lg": { "$value": { "fontFamily": "{fontFamily.sans}", "fontSize": "clamp(2.25rem,4.5vw,3.75rem)", "fontWeight": 800, "lineHeight": 1.08, "letterSpacing": "-0.015em" }, "$description": "Section heading" },
    "headline":   { "$value": { "fontFamily": "{fontFamily.sans}", "fontSize": "1.75rem", "fontWeight": 700, "lineHeight": 1.2 }, "$description": "Card / block title" },
    "title":      { "$value": { "fontFamily": "{fontFamily.sans}", "fontSize": "1.25rem", "fontWeight": 600, "lineHeight": 1.3 }, "$description": "Sub-title" },
    "body-lg":    { "$value": { "fontFamily": "{fontFamily.sans}", "fontSize": "1.125rem", "fontWeight": 400, "lineHeight": 1.7 }, "$description": "Lead paragraph" },
    "body":       { "$value": { "fontFamily": "{fontFamily.sans}", "fontSize": "1rem", "fontWeight": 400, "lineHeight": 1.7 }, "$description": "Body text" },
    "body-sm":    { "$value": { "fontFamily": "{fontFamily.sans}", "fontSize": "0.875rem", "fontWeight": 400, "lineHeight": 1.6 }, "$description": "Small text" },
    "caption":    { "$value": { "fontFamily": "{fontFamily.sans}", "fontSize": "0.8125rem", "fontWeight": 500, "lineHeight": 1.5 }, "$description": "Caption" },
    "eyebrow":    { "$value": { "fontFamily": "{fontFamily.sans}", "fontSize": "0.8125rem", "fontWeight": 600, "lineHeight": 1, "letterSpacing": "0.14em", "textTransform": "uppercase" }, "$description": "Section eyebrow label (TẦM NHÌN / SỨ MỆNH)" }
  },
  "space": {
    "$type": "dimension",
    "1": { "$value": "0.25rem" }, "2": { "$value": "0.5rem" }, "3": { "$value": "0.75rem" },
    "4": { "$value": "1rem" }, "5": { "$value": "1.25rem" }, "6": { "$value": "1.5rem" },
    "8": { "$value": "2rem" }, "10": { "$value": "2.5rem" }, "12": { "$value": "3rem" },
    "16": { "$value": "4rem" }, "20": { "$value": "5rem" }, "24": { "$value": "6rem" },
    "section-y": { "$value": "clamp(4rem,10vw,7.5rem)", "$description": "Vertical rhythm between sections" }
  },
  "layout": {
    "$type": "dimension",
    "container-max": { "$value": "75rem", "$description": "Max content width (1200px)" },
    "content-max":   { "$value": "45rem", "$description": "Reading column width (720px)" },
    "gutter":        { "$value": "clamp(1.25rem,4vw,2rem)", "$description": "Horizontal page padding" }
  },
  "radius": {
    "$type": "dimension",
    "sm": { "$value": "0.375rem" }, "md": { "$value": "0.625rem" }, "lg": { "$value": "1rem" },
    "xl": { "$value": "1.5rem" }, "pill": { "$value": "624.9375rem" }, "full": { "$value": "9999px" }
  },
  "shadow": {
    "$type": "shadow",
    "sm":      { "$value": "0 1px 2px rgba(22,24,29,0.06)", "$description": "Hairline lift" },
    "md":      { "$value": "0 4px 16px rgba(22,24,29,0.08)", "$description": "Card elevation" },
    "lg":      { "$value": "0 12px 32px rgba(22,24,29,0.12)", "$description": "Overlay / modal" },
    "primary": { "$value": "0 8px 24px rgba(218,31,38,0.30)", "$description": "Primary CTA glow (optional)" }
  },
  "motion": {
    "duration": {
      "$type": "duration",
      "fast": { "$value": "150ms" }, "base": { "$value": "250ms" }, "slow": { "$value": "400ms" }
    },
    "easing": {
      "$type": "cubicBezier",
      "standard":   { "$value": [0.4, 0, 0.2, 1] },
      "out":        { "$value": [0, 0, 0.2, 1] },
      "emphasized": { "$value": [0.2, 0, 0, 1] }
    }
  },
  "breakpoint": {
    "$type": "dimension",
    "sm": { "$value": "40rem" }, "md": { "$value": "48rem" }, "lg": { "$value": "64rem" },
    "xl": { "$value": "80rem" }, "2xl": { "$value": "96rem" }
  }
}
```

## D. preview.html — Style guide trực quan (responsive)

```html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Thiên Khôi Group — Design System Preview</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  :root{
    --canvas:#fff; --surface-1:#f7f7f8; --surface-2:#edeef0; --inverse:#16181d;
    --ink:#16181d; --ink-muted:#4d525b; --ink-subtle:#9aa0a9; --on-inverse:#fff;
    --hairline:rgba(22,24,29,.10); --hairline-strong:rgba(22,24,29,.18);
    --primary:#da1f26; --primary-hover:#b81a20; --primary-press:#8f1318; --primary-tint:#fdecec;
    --success:#1f9d55; --warning:#e8a317; --error:#d32029; --info:#2b6cb0;
    --font:"Be Vietnam Pro","Inter",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;
    --container:75rem; --gutter:clamp(1.25rem,4vw,2rem); --section-y:clamp(4rem,9vw,7rem);
    --sm-r:.375rem; --md-r:.625rem; --lg-r:1rem; --xl-r:1.5rem; --pill:624.9375rem;
    --sh-sm:0 1px 2px rgba(22,24,29,.06); --sh-md:0 4px 16px rgba(22,24,29,.08);
    --sh-lg:0 12px 32px rgba(22,24,29,.12); --sh-pr:0 8px 24px rgba(218,31,38,.30);
    --ease:cubic-bezier(.4,0,.2,1);
  }
  *{margin:0;padding:0;box-sizing:border-box}
  html{-webkit-text-size-adjust:100%;text-size-adjust:100%;scroll-behavior:smooth}
  body{font-family:var(--font);color:var(--ink);background:var(--canvas);line-height:1.7;-webkit-font-smoothing:antialiased}
  ::selection{background:var(--primary);color:#fff}
  :focus-visible{outline:2px solid var(--primary);outline-offset:2px}
  a{color:inherit}
  .wrap{max-width:var(--container);margin:0 auto;padding-inline:var(--gutter)}
  .eyebrow{font-size:.8125rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--primary)}
  h2.sec{font-size:clamp(1.75rem,3.5vw,2.5rem);font-weight:800;letter-spacing:-.015em;line-height:1.1;margin:.5rem 0 2rem}
  .muted{color:var(--ink-muted)}

  /* sticky nav */
  nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.85);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--hairline)}
  nav .wrap{display:flex;align-items:center;gap:1.5rem;height:60px;overflow-x:auto}
  nav .brand{font-weight:800;letter-spacing:-.01em;white-space:nowrap}
  nav .brand b{color:var(--primary)}
  nav a{font-size:.85rem;font-weight:500;color:var(--ink-muted);text-decoration:none;white-space:nowrap}
  nav a:hover{color:var(--ink)}

  section{padding-block:var(--section-y)}
  section + section{border-top:1px solid var(--hairline)}

  /* hero */
  .hero{background:var(--inverse);color:var(--on-inverse)}
  .hero h1{font-size:clamp(2.75rem,7vw,5.5rem);font-weight:800;letter-spacing:-.02em;line-height:1.04;margin:1rem 0}
  .hero h1 b{color:var(--primary)}
  .hero p{max-width:46rem;color:#c3c7cd;font-size:clamp(1rem,1.6vw,1.2rem);font-weight:300}
  .hero .eyebrow{color:#fff;opacity:.7}

  /* swatches */
  .grid{display:grid;gap:1rem}
  .sw-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
  .sw{border:1px solid var(--hairline);border-radius:var(--md-r);overflow:hidden;background:var(--canvas)}
  .sw .chip{height:84px}
  .sw .meta{padding:.7rem .8rem}
  .sw .meta .nm{font-weight:600;font-size:.85rem}
  .sw .meta .hex{font-size:.75rem;color:var(--ink-muted);font-variant-numeric:tabular-nums}

  /* type scale */
  .type-row{display:flex;align-items:baseline;gap:1.2rem;padding:1rem 0;border-bottom:1px solid var(--hairline);flex-wrap:wrap}
  .type-row .tk{flex:0 0 120px;font-size:.72rem;color:var(--ink-subtle);font-weight:600;text-transform:uppercase;letter-spacing:.08em}

  /* spacing/radius */
  .chips{display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-end}
  .spc{background:var(--primary-tint);border:1px solid var(--primary);border-radius:4px}
  .rad{width:84px;height:84px;background:var(--surface-2);border:1px solid var(--hairline);display:grid;place-items:end;padding:.4rem;font-size:.7rem;color:var(--ink-muted)}

  .shadow-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1.5rem}
  .shadow-grid .box{height:96px;background:var(--canvas);border-radius:var(--lg-r);display:grid;place-items:center;font-size:.78rem;color:var(--ink-muted)}

  /* components */
  .btn{font:inherit;font-weight:600;font-size:1rem;border:1px solid transparent;border-radius:var(--pill);padding:.875rem 1.75rem;cursor:pointer;transition:all var(--ease) .2s}
  .btn-primary{background:var(--primary);color:#fff}
  .btn-primary:hover{background:var(--primary-hover);box-shadow:var(--sh-pr)}
  .btn-primary:active{transform:scale(.98);background:var(--primary-press)}
  .btn-outline{background:transparent;color:var(--ink);border-color:var(--hairline-strong)}
  .btn-outline:hover{border-color:var(--ink);background:var(--surface-1)}
  .row{display:flex;gap:1rem;flex-wrap:wrap;align-items:center}

  .stat{display:flex;gap:2.5rem;flex-wrap:wrap}
  .stat .n{font-size:clamp(2.25rem,4vw,3.25rem);font-weight:800;letter-spacing:-.02em;line-height:1}
  .stat .l{font-size:.85rem;color:var(--ink-muted);max-width:160px}

  .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1.25rem}
  .card{border:1px solid var(--hairline);border-radius:var(--xl-r);padding:1.6rem;background:var(--surface-1);transition:all var(--ease) .25s}
  .card:hover{box-shadow:var(--sh-md);transform:translateY(-4px)}
  .card .badge{display:inline-block;font-size:.7rem;font-weight:600;color:var(--primary);background:var(--primary-tint);padding:.25rem .6rem;border-radius:var(--pill);margin-bottom:.8rem}
  .card h4{font-size:1.15rem;font-weight:700;margin-bottom:.4rem}
  .card p{font-size:.9rem;color:var(--ink-muted)}

  .field{max-width:420px}
  .field label{display:block;font-size:.85rem;font-weight:500;margin-bottom:.4rem}
  .field input{width:100%;font:inherit;background:var(--canvas);border:1px solid var(--hairline-strong);border-radius:var(--md-r);padding:.75rem 1rem;transition:.2s}
  .field input:focus{outline:none;border-color:var(--primary);box-shadow:0 0 0 3px var(--primary-tint)}

  .dd{display:grid;grid-template-columns:1fr 1fr;gap:1.25rem}
  @media(max-width:640px){.dd{grid-template-columns:1fr}}
  .dd .col{border-radius:var(--lg-r);padding:1.4rem 1.6rem;border:1px solid var(--hairline)}
  .dd .do{background:rgba(31,157,85,.06)}
  .dd .dont{background:rgba(211,32,41,.05)}
  .dd h4{font-size:1rem;margin-bottom:.6rem}
  .dd ul{list-style:none;display:flex;flex-direction:column;gap:.55rem}
  .dd li{font-size:.88rem;color:var(--ink-muted);padding-left:1.4rem;position:relative}
  .dd .do li::before{content:"✓";position:absolute;left:0;color:var(--success);font-weight:700}
  .dd .dont li::before{content:"✕";position:absolute;left:0;color:var(--error);font-weight:700}

  footer{background:var(--inverse);color:var(--on-inverse);padding-block:3.5rem}
  footer a{color:var(--ink-subtle);text-decoration:none;font-size:.9rem}
  footer a:hover{color:#fff}
  .dl{display:flex;gap:.8rem;flex-wrap:wrap;margin-top:1rem}
  .dl a{border:1px solid rgba(255,255,255,.25);border-radius:var(--pill);padding:.5rem 1rem;font-size:.82rem}

  /* entrance */
  .reveal{opacity:0;transform:translateY(20px);transition:opacity .6s var(--ease),transform .6s var(--ease)}
  .reveal.in{opacity:1;transform:none}
  @media(prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}}
</style>
</head>
<body>

<nav><div class="wrap">
  <span class="brand">Thiên Khôi<b>.</b> DS</span>
  <a href="#color">Màu</a><a href="#type">Chữ</a><a href="#space">Spacing</a>
  <a href="#shadow">Shadow</a><a href="#comp">Components</a><a href="#dd">Do/Don't</a>
</div></nav>

<!-- HERO -->
<section class="hero"><div class="wrap">
  <span class="eyebrow">Design System · v1.0</span>
  <h1>Tiên phong<br><b>Công nghệ</b> Môi giới</h1>
  <p>Hệ thống thiết kế cho hệ sinh thái Thiên Khôi Group — token màu, typography, spacing và component chuẩn Tailwind CSS, responsive trên mọi nền tảng.</p>
</div></section>

<!-- COLOR -->
<section id="color"><div class="wrap">
  <span class="eyebrow reveal">01 — Color</span>
  <h2 class="sec reveal">Bảng màu thương hiệu</h2>
  <div class="grid sw-grid reveal" id="swatches"></div>
</div></section>

<!-- TYPE -->
<section id="type"><div class="wrap">
  <span class="eyebrow reveal">02 — Typography</span>
  <h2 class="sec reveal">Type scale — Be Vietnam Pro</h2>
  <div class="reveal" id="typescale"></div>
</div></section>

<!-- SPACING + RADIUS -->
<section id="space"><div class="wrap">
  <span class="eyebrow reveal">03 — Spacing &amp; Radius</span>
  <h2 class="sec reveal">Nhịp 4px &amp; bo góc</h2>
  <p class="muted reveal" style="margin-bottom:1rem">Spacing scale (base 4px)</p>
  <div class="chips reveal" id="spacing"></div>
  <p class="muted reveal" style="margin:2rem 0 1rem">Border radius</p>
  <div class="chips reveal" id="radius"></div>
</div></section>

<!-- SHADOW -->
<section id="shadow"><div class="wrap">
  <span class="eyebrow reveal">04 — Elevation</span>
  <h2 class="sec reveal">Shadow scale</h2>
  <div class="shadow-grid reveal">
    <div class="box" style="box-shadow:var(--sh-sm)">shadow-sm</div>
    <div class="box" style="box-shadow:var(--sh-md)">shadow-md</div>
    <div class="box" style="box-shadow:var(--sh-lg)">shadow-lg</div>
    <div class="box" style="box-shadow:var(--sh-pr)">shadow-primary</div>
  </div>
</div></section>

<!-- COMPONENTS -->
<section id="comp"><div class="wrap">
  <span class="eyebrow reveal">05 — Components</span>
  <h2 class="sec reveal">Mẫu giao diện</h2>

  <p class="muted reveal" style="margin-bottom:.8rem">Buttons</p>
  <div class="row reveal" style="margin-bottom:2.5rem">
    <button class="btn btn-primary">Liên hệ hợp tác</button>
    <button class="btn btn-outline">Tìm hiểu thêm</button>
  </div>

  <p class="muted reveal" style="margin-bottom:.8rem">Stat block</p>
  <div class="stat reveal" style="margin-bottom:2.5rem">
    <div><div class="n">63<span style="color:var(--primary)">+</span></div><div class="l">Trụ sở &amp; Chi nhánh toàn quốc</div></div>
    <div><div class="n">10K<span style="color:var(--primary)">+</span></div><div class="l">Nhà Tư vấn, nhà Môi giới</div></div>
    <div><div class="n">1M<span style="color:var(--primary)">+</span></div><div class="l">Thông tin BĐS xác thực</div></div>
  </div>

  <p class="muted reveal" style="margin-bottom:.8rem">Member-brand cards</p>
  <div class="cards reveal" style="margin-bottom:2.5rem">
    <div class="card"><span class="badge">Real Estate</span><h4>Thiên Khôi Real Estate</h4><p>Dữ liệu lớn, xác thực về BĐS thổ cư, nhà phố hai miền.</p></div>
    <div class="card"><span class="badge">Tech</span><h4>Thiên Khôi Tech</h4><p>Nghiên cứu &amp; phát triển giải pháp công nghệ cho toàn hệ sinh thái.</p></div>
    <div class="card"><span class="badge">Valuation</span><h4>Thiên Khôi Valuation</h4><p>Công cụ định giá tiên tiến, dữ liệu hỗ trợ điều tiết thị trường.</p></div>
  </div>

  <p class="muted reveal" style="margin-bottom:.8rem">Input field</p>
  <div class="field reveal">
    <label for="mail">Email liên hệ</label>
    <input id="mail" type="email" placeholder="ban@thienkhoi.com">
  </div>
</div></section>

<!-- DO / DON'T -->
<section id="dd"><div class="wrap">
  <span class="eyebrow reveal">06 — Guidelines</span>
  <h2 class="sec reveal">Do's &amp; Don'ts</h2>
  <div class="dd reveal">
    <div class="col do"><h4>Nên</h4><ul>
      <li>Dùng đỏ <code>primary</code> chỉ cho CTA &amp; nhấn mạnh — giữ đỏ là điểm nhấn hiếm.</li>
      <li>Mở section bằng <code>eyebrow</code> IN HOA rồi tới tiêu đề lớn.</li>
      <li>Phân tách bằng <code>hairline</code> + đổi nền canvas↔surface-1.</li>
      <li>Phủ <code>scrim</code> lên ảnh khi đặt chữ trắng (đạt AA).</li>
    </ul></div>
    <div class="col dont"><h4>Không nên</h4><ul>
      <li>Tô đỏ <code>primary</code> lên mảng nền lớn.</li>
      <li>Dùng <code>display-xl</code> cho nhiều tiêu đề mỗi màn.</li>
      <li>Đặt chữ <code>ink</code> lên ảnh chưa phủ scrim.</li>
      <li>Trộn <code>success/warning/info</code> vào ngữ cảnh thương hiệu.</li>
    </ul></div>
  </div>
</div></section>

<footer><div class="wrap">
  <div class="eyebrow" style="color:#fff;opacity:.6">Tài liệu đi kèm</div>
  <p style="margin-top:.5rem;color:var(--ink-subtle);font-size:.9rem">DESIGN.md · tokens.json (DTCG) · variables.css · theme.css (Tailwind v4)</p>
  <div class="dl">
    <a href="./DESIGN.md">DESIGN.md</a>
    <a href="./tokens.json">tokens.json</a>
    <a href="./variables.css">variables.css</a>
    <a href="./theme.css">theme.css</a>
  </div>
  <p style="margin-top:1.5rem;font-size:.8rem;color:var(--ink-subtle)">Token suy ra từ nhận diện hiển thị tại thienkhoi.com · Hex phụ/font là best-fit, cần đối chiếu brand guideline gốc.</p>
</div></footer>

<script>
  const COLORS=[
    ["primary","#da1f26"],["primary-hover","#b81a20"],["primary-press","#8f1318"],["primary-tint","#fdecec"],
    ["ink","#16181d"],["ink-muted","#4d525b"],["ink-subtle","#9aa0a9"],
    ["canvas","#ffffff"],["surface-1","#f7f7f8"],["surface-2","#edeef0"],["surface-inverse","#16181d"],
    ["success","#1f9d55"],["warning","#e8a317"],["error","#d32029"],["info","#2b6cb0"]
  ];
  const sw=document.getElementById("swatches");
  COLORS.forEach(([n,h])=>{
    const border=(h.toLowerCase()==="#ffffff")?";border:1px solid var(--hairline)":"";
    sw.insertAdjacentHTML("beforeend",
     `<div class="sw"><div class="chip" style="background:${h}${border}"></div><div class="meta"><div class="nm">${n}</div><div class="hex">${h}</div></div></div>`);
  });

  const TYPE=[
    ["display-xl","clamp(2.75rem,6vw,5.5rem)",800,"-0.02em","Tiên phong Công nghệ"],
    ["display-lg","clamp(2.25rem,4.5vw,3.75rem)",800,"-0.015em","Hệ sinh thái Đa lĩnh vực"],
    ["headline","1.75rem",700,"0","Thiên Khôi Real Estate"],
    ["title","1.25rem",600,"0","Giá trị cốt lõi"],
    ["body-lg","1.125rem",400,"0","Công nghệ kết nối các nhà Tư vấn, Môi giới."],
    ["body","1rem",400,"0","Mang lại sự tiện lợi và tối ưu cho thị trường."],
    ["body-sm","0.875rem",400,"0","Hệ sinh thái công nghệ hỗ trợ đào tạo."],
    ["eyebrow","0.8125rem",600,"0.14em","TẦM NHÌN"]
  ];
  const ts=document.getElementById("typescale");
  TYPE.forEach(([n,s,w,ls,txt])=>{
    const up=n==="eyebrow"?"text-transform:uppercase;":"";
    ts.insertAdjacentHTML("beforeend",
     `<div class="type-row"><span class="tk">${n}</span><span style="font-size:${s};font-weight:${w};letter-spacing:${ls};line-height:1.1;${up}">${txt}</span></div>`);
  });

  const SP=[4,8,12,16,24,32,48,64];
  const sp=document.getElementById("spacing");
  SP.forEach(v=>sp.insertAdjacentHTML("beforeend",
    `<div style="text-align:center"><div class="spc" style="width:${v}px;height:${v}px"></div><div style="font-size:.7rem;color:var(--ink-muted);margin-top:.4rem">${v}</div></div>`));

  const RA=[["sm",6],["md",10],["lg",16],["xl",24],["pill",42]];
  const ra=document.getElementById("radius");
  RA.forEach(([n,v])=>ra.insertAdjacentHTML("beforeend",
    `<div class="rad" style="border-radius:${v}px">${n}</div>`));

  // reveal on scroll
  const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
</script>
</body>
</html>
```
