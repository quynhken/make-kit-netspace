# AntCMS Design System

> **Source:** https://www.figma.com/design/xlzwV5oK88vclt8d8y3FAQ/AntCMS-—-Design-System
> **Version:** v1.1
> **Themes:** Orange Ember (default) · Ocean Blue · Forest Green · Violet
> **Modes:** Light · Dark
> **Font:** Be Vietnam Pro (Vietnamese-first)
> **Built on:** HeroUI · Tailwind CSS

---

## Brand Overview

AntCMS là hệ thống quản lý nội dung thế hệ mới dành cho tòa soạn báo chí Việt Nam. Visual identity được xây dựng trên triết lý **editorial utility** — giao diện phục vụ nội dung, không cạnh tranh với nó. Nền tảng là **Ink Scale**: một dải 11 bước từ gần-đen (#0D0E10) đến gần-trắng (#F5F6F8), cho phép content thở và nổi bật tự nhiên. Điểm nhấn duy nhất là **Orange Ember (#FE5B11)** — màu primary xuất hiện đúng một lần trên mỗi màn hình, tại nơi quan trọng nhất: CTA button, focus ring, active state, badge "Breaking".

Typography dùng **Be Vietnam Pro** — font được thiết kế tối ưu cho tiếng Việt với đầy đủ dấu thanh, trọng lượng từ 300 đến 800. Chỉ một font family duy nhất cho toàn bộ interface, phân cấp bằng weight và size thay vì font đa dạng. Kiến trúc component theo hướng **flat editorial**: border làm ranh giới phân tầng thay vì shadow, card nền trắng trên surface xám nhạt thay vì elevation. Hệ thống hỗ trợ **Dark/Light mode** và **4 Color Themes** thông qua CSS Variables — toàn bộ component tự switch khi thay đổi `data-mode` và `data-theme` trên thẻ HTML.

---

## Color System

### Ink Scale — Neutral Foundation

Nền tảng trung tính cho toàn bộ UI. Content là nhân vật chính.

| Token | Hex | CSS Variable | Vai trò |
|-------|-----|-------------|---------|
| `ink/950` | `#0D0E10` | `--ant-ink-950` | Topbar nền tối, màu cao nhất |
| `ink/900` | `#1A1C21` | `--ant-ink-900` | Primary text, heading chính |
| `ink/800` | `#2C2F38` | `--ant-ink-800` | Dark surface raised (dark mode) |
| `ink/700` | `#3F4451` | `--ant-ink-700` | Form label, sub-heading |
| `ink/600` | `#565C6B` | `--ant-ink-600` | Secondary text, nav item |
| `ink/500` | `#737A8C` | `--ant-ink-500` | Muted text, metadata |
| `ink/400` | `#939BAD` | `--ant-ink-400` | Tertiary text, placeholder |
| `ink/300` | `#B5BBCA` | `--ant-ink-300` | Disabled text, divider |
| `ink/200` | `#D4D8E2` | `--ant-ink-200` | Input border default |
| `ink/100` | `#EAECF0` | `--ant-ink-100` | Card border, divider subtle |
| `ink/50`  | `#F5F6F8` | `--ant-ink-50`  | Page background, table alt row |

### Primary Color Themes

4 bộ màu primary, switch bằng `data-theme` attribute. Tất cả component tự adaptive.

| Theme | `data-theme` | Primary 500 | CSS Variable | Use case |
|-------|-------------|-------------|-------------|---------|
| **Orange Ember** *(default)* | `orange-ember` | `#FE5B11` | `--ant-primary-500` | Newsroom, editorial tool |
| **Ocean Blue** | `ocean-blue` | `#2563EB` | `--ant-primary-500` | Corporate portal |
| **Forest Green** | `forest-green` | `#16A34A` | `--ant-primary-500` | Environment / health |
| **Violet** | `violet` | `#7C3AED` | `--ant-primary-500` | Tech / creative |

#### Orange Ember Scale (Default Theme)

| Step | Hex | CSS Variable | Usage |
|------|-----|-------------|-------|
| `primary/50`  | `#FFF7F3` | `--ant-primary-50`  | Hover bg on sidebar item active |
| `primary/100` | `#FFF0E8` | `--ant-primary-100` | Badge bg "Breaking", tag bg |
| `primary/200` | `#FFCFB3` | `--ant-primary-200` | Tag border active |
| `primary/300` | `#FF9E6E` | `--ant-primary-300` | — |
| `primary/400` | `#FF7A3D` | `--ant-primary-400` | Hover on solid button |
| `primary/500` | `#FE5B11` | `--ant-primary-500` | ★ DEFAULT — CTA button, focus ring, active |
| `primary/600` | `#E04800` | `--ant-primary-600` | Active pressed, badge text "Breaking" |
| `primary/700` | `#C23D00` | `--ant-primary-700` | Darkest — hover text on light bg |

### Semantic Tokens — Light / Dark Mode

Dùng các token này trong component. Không hardcode hex.

| Token | CSS Variable | Light | Dark | Vai trò |
|-------|-------------|-------|------|---------|
| `surface/base`    | `--ant-surface-base`    | `#FFFFFF` | `#0D0E10` | Page background |
| `surface/subtle`  | `--ant-surface-subtle`  | `#F5F6F8` | `#1A1C21` | Section bg, alt table row |
| `surface/raised`  | `--ant-surface-raised`  | `#FFFFFF` | `#2C2F38` | Card, modal, popover |
| `surface/overlay` | `--ant-surface-overlay` | `#F5F6F8` | `#3F4451` | Sidebar nav background |
| `surface/inverse` | `--ant-surface-inverse` | `#1A1C21` | `#FFFFFF` | Tooltip dark, badge dark |
| `text/primary`    | `--ant-text-primary`    | `#1A1C21` | `#F5F6F8` | Body text, heading |
| `text/secondary`  | `--ant-text-secondary`  | `#737A8C` | `#939BAD` | Label, metadata, nav item |
| `text/tertiary`   | `--ant-text-tertiary`   | `#939BAD` | `#565C6B` | Placeholder, hint |
| `text/disabled`   | `--ant-text-disabled`   | `#B5BBCA` | `#3F4451` | Disabled state |
| `text/inverse`    | `--ant-text-inverse`    | `#FFFFFF` | `#0D0E10` | Text trên nền tối |
| `text/on-primary` | `--ant-text-on-primary` | `#FFFFFF` | `#FFFFFF` | Text trên primary button |
| `border/subtle`   | `--ant-border-subtle`   | `#EAECF0` | `#2C2F38` | Card border, divider |
| `border/default`  | `--ant-border-default`  | `#D4D8E2` | `#3F4451` | Input border default |
| `border/strong`   | `--ant-border-strong`   | `#B5BBCA` | `#565C6B` | Input border hover |
| `border/focus`    | `--ant-border-focus`    | `#FE5B11` | `#FE5B11` | Focus ring — always primary/500 |
| `interactive`     | `--ant-interactive`     | `#F5F6F8` | `#2C2F38` | Ghost/light button bg |
| `interactive/hover` | `--ant-interactive-hover` | `#EAECF0` | `#3F4451` | Hover state |
| `interactive/active` | `--ant-interactive-active` | `#D4D8E2` | `#565C6B` | Pressed state |
| `interactive/disabled` | `--ant-interactive-disabled` | `#EAECF0` | `#2C2F38` | Disabled bg |
| `interactive/disabled-fg` | `--ant-interactive-disabled-fg` | `#B5BBCA` | `#3F4451` | Disabled text |

### Semantic Status Colors

| Group | 600 (text/icon) | 500 (solid) | 100 (bg light) | CSS Variables |
|-------|----------------|-------------|----------------|---------------|
| **Success** | `#1A7F4B` | `#22A05E` | `#E8F7EF` | `--ant-status-success-*` |
| **Warning** | `#9A5B0A` | `#D4860F` | `#FEF5E4` | `--ant-status-warning-*` |
| **Error**   | `#B91C1C` | `#DC2626` | `#FEE2E2` | `--ant-status-error-*` |
| **Info**    | `#1D60A8` | `#2479D5` | `#EBF4FF` | `--ant-status-info-*` |

### Theme Switching

```html
<!-- Mặc định: Light + Orange Ember -->
<html>

<!-- Dark mode -->
<html data-mode="dark">

<!-- Đổi theme -->
<html data-theme="ocean-blue">
<html data-theme="forest-green">
<html data-theme="violet">

<!-- Dark + Theme -->
<html data-theme="violet" data-mode="dark">
```

### Usage Rules

- Chỉ dùng `primary/500` cho primary action và focus ring. Không dùng màu này làm decoration.
- Không hardcode hex trong component — luôn dùng CSS variable `--ant-*` để dark mode hoạt động đúng.
- Dark mode không phải "invert màu" — mỗi semantic token có giá trị riêng được thiết kế cho nền tối.
- 4 status colors (success/warning/error/info) không thay đổi theo theme, chỉ thay đổi theo mode.
- Không dùng `text/primary` trên nền màu primary — dùng `text/on-primary` (#FFFFFF).

---

## Typography

### Font Family

| Role | Family | Subset | CSS Variable |
|------|--------|--------|-------------|
| **UI & Display** | Be Vietnam Pro | `vietnamese, latin` | `--ant-font-sans` |
| **Code / Mono** | DM Mono | `latin` | `--ant-font-mono` |

Be Vietnam Pro là font được thiết kế chuyên cho tiếng Việt — đầy đủ dấu sắc, huyền, hỏi, ngã, nặng. Không cần fallback font khác cho bất kỳ nội dung tiếng Việt nào.

**Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=DM+Mono:wght@400;500&display=swap&subset=vietnamese,latin');
```

**Next.js:**
```tsx
import { Be_Vietnam_Pro, DM_Mono } from 'next/font/google';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--ant-font-sans',
});
```

### Font Weights

| Weight | Value | Usage |
|--------|-------|-------|
| Light | 300 | Decorative large text, tagline |
| Regular | 400 | Body copy, table cell, hint |
| Medium | 500 | Card body, nav item normal |
| SemiBold | 600 | Nav item active, label, card title |
| Bold | 700 | Page title, section heading, button |
| ExtraBold | 800 | Stat number, hero heading |

### Type Scale

| Token | Figma Style | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|-------------|------|--------|-------------|----------------|-------|
| `text-xs`   | `Body/text-xs`   | 12px | 400 Regular   | 1.50 | 0      | Timestamp, caption, metadata |
| `text-sm`   | `Body/text-sm`   | 13px | 400 Regular   | 1.50 | 0      | Table cell, label phụ |
| `text-md`   | `Body/text-md`   | 14px | 400 Regular   | 1.50 | 0      | Body mặc định, form input |
| `text-base` | `Body/text-base` | 15px | 400 Regular   | 1.60 | 0      | Paragraph, card body |
| `text-lg`   | `Body/text-lg`   | 16px | 600 SemiBold  | 1.50 | −0.16px | Card title, nav item |
| `text-xl`   | `Body/text-xl`   | 18px | 600 SemiBold  | 1.40 | −0.18px | Section heading |
| `text-2xl`  | `Body/text-2xl`  | 20px | 700 Bold      | 1.35 | −0.40px | Page sub-title |
| `text-3xl`  | `Body/text-3xl`  | 24px | 700 Bold      | 1.30 | −0.48px | Page title chính |
| `text-4xl`  | `Body/text-4xl`  | 30px | 800 ExtraBold | 1.20 | −0.90px | Hero / display heading |

### Label Scale

| Token | Figma Style | Size | Weight | Letter Spacing | Usage |
|-------|-------------|------|--------|----------------|-------|
| `label-xs` | `Label/label-xs` | 10px | 700 Bold     | +0.8px | Table header, badge |
| `label-sm` | `Label/label-sm` | 11px | 600 SemiBold | +0.44px | Tag, section label |
| `label-md` | `Label/label-md` | 12px | 600 SemiBold | +0.24px | Form label |
| `label-lg` | `Label/label-lg` | 13px | 600 SemiBold | 0 | Button sm, nav |

### Code / Mono Scale

| Token | Figma Style | Size | Family | Usage |
|-------|-------------|------|--------|-------|
| `mono-sm` | `Code/mono-sm` | 11px | DM Mono Regular | Token name, inline code |
| `mono-md` | `Code/mono-md` | 12px | DM Mono Regular | Code block |
| `mono-lg` | `Code/mono-lg` | 13px | DM Mono Medium  | Code callout |

### CSS Variables

```css
--ant-font-sans: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif;
--ant-font-mono: 'DM Mono', 'Courier New', monospace;
--ant-text-xs:   0.75rem;    /* 12px */
--ant-text-sm:   0.8125rem;  /* 13px */
--ant-text-md:   0.875rem;   /* 14px */
--ant-text-base: 0.9375rem;  /* 15px */
--ant-text-lg:   1rem;       /* 16px */
--ant-text-xl:   1.125rem;   /* 18px */
--ant-text-2xl:  1.25rem;    /* 20px */
--ant-text-3xl:  1.5rem;     /* 24px */
--ant-text-4xl:  1.875rem;   /* 30px */
```

### Typography Rules

- Chỉ một font family duy nhất: Be Vietnam Pro. Phân cấp bằng weight, không bằng font khác nhau.
- Heading từ `text-xl` trở lên dùng `letter-spacing` âm (`−0.18px` → `−0.90px`) để cân bằng visual density.
- Không dùng weight 700+ cho body text — phá vỡ cảm giác "editorial clean".
- `label-*` dành riêng cho UI chrome (table header, badge, nav section label). Không dùng trong body copy.
- `mono-*` dành cho code, token name, timestamp, ID. Không dùng cho UI text thông thường.

---

## Spacing

Base unit: **4px**. Mọi spacing phải dùng token — không hardcode pixel.

| Token | Value | CSS Variable | Usage điển hình |
|-------|-------|-------------|-----------------|
| `sp/1`  | 4px  | `--ant-sp-1`  | Icon margin, inline gap |
| `sp/2`  | 8px  | `--ant-sp-2`  | Badge padding, button icon gap |
| `sp/3`  | 12px | `--ant-sp-3`  | Badge padding rộng hơn |
| `sp/4`  | 16px | `--ant-sp-4`  | Component internal padding, card header |
| `sp/5`  | 20px | `--ant-sp-5`  | Button padding lg, section sub-gap |
| `sp/6`  | 24px | `--ant-sp-6`  | Card body padding, modal padding |
| `sp/8`  | 32px | `--ant-sp-8`  | Card padding standard |
| `sp/10` | 40px | `--ant-sp-10` | Section vertical padding |
| `sp/12` | 48px | `--ant-sp-12` | Large component gap |
| `sp/16` | 64px | `--ant-sp-16` | Section gaps |
| `sp/20` | 80px | `--ant-sp-20` | Large section spacing |
| `sp/24` | 96px | `--ant-sp-24` | Page section spacing max |

---

## Border Radius

| Token | Value | CSS Variable | Usage |
|-------|-------|-------------|-------|
| `radius/none` | 0px    | `--ant-radius-none` | Divider, separator line |
| `radius/sm`   | 4px    | `--ant-radius-sm`   | Badge, tag, small chip |
| `radius/md`   | 6px    | `--ant-radius-md`   | Button, input, select |
| `radius/lg`   | 10px   | `--ant-radius-lg`   | Card, panel, modal |
| `radius/xl`   | 16px   | `--ant-radius-xl`   | Large modal, drawer |
| `radius/full` | 9999px | `--ant-radius-full` | Avatar, pill, toggle |

Radius nhỏ hơn mặc định HeroUI (HeroUI dùng 12px cho medium). AntCMS dùng `6px` cho button/input để ra cảm giác B2B tool chuyên nghiệp thay vì consumer app.

---

## Shadows

AntCMS dùng **border làm ranh giới phân tầng** thay vì shadow. Shadow chỉ xuất hiện ở dropdown, modal, popover — nơi cần depth thực sự.

| Token | Value | CSS Variable | Usage |
|-------|-------|-------------|-------|
| `shadow/sm` | `0 1px 2px rgba(13,14,16,0.06)` | `--ant-shadow-sm` | Button hover, floating chip |
| `shadow/md` | `0 2px 8px rgba(13,14,16,0.08), 0 0 0 1px rgba(13,14,16,0.04)` | `--ant-shadow-md` | Dropdown, tooltip, popover |
| `shadow/lg` | `0 8px 24px rgba(13,14,16,0.10), 0 0 0 1px rgba(13,14,16,0.04)` | `--ant-shadow-lg` | Modal, drawer, command palette |

Không dùng shadow trên card thông thường. Card phân tầng bằng `border: 1px solid var(--ant-border-subtle)`.

---

## Components

### Button

**Figma node:** `Button` (id: `7:44`)  
**HeroUI:** `<Button>`  
**CSS class:** `.ant-btn .ant-btn-{variant} .ant-btn-{size}`

#### Variants

| Variant | Background | Text | Border | Usage |
|---------|-----------|------|--------|-------|
| `solid` | `primary/500` | `text/on-primary` | none | Primary CTA — tạo bài, xuất bản |
| `secondary` | `surface/inverse` | `text/inverse` | none | Secondary action quan trọng |
| `bordered` | transparent | `text/primary` | `border/default` | Lưu nháp, cancel bổ sung |
| `ghost` | transparent | `text/secondary` | none | Huỷ bỏ, dismiss |
| `light` | `interactive` | `text/primary` | none | Xem trước, neutral action |
| `danger` | `status/error/500` | white | none | Xoá, destructive action |

#### Sizes

| Size | Height | Padding H | Font size | Radius |
|------|--------|-----------|-----------|--------|
| `sm` | 28px | 12px | 12px | `radius/sm` (4px) |
| `md` | 34px | 16px | 13px | `radius/md` (6px) |
| `lg` | 40px | 20px | 14px | `radius/md` (6px) |

#### States

- **Hover:** solid → `primary/600`; bordered → border `border/strong` + bg `interactive`
- **Active/pressed:** `transform: translateY(1px)`
- **Loading:** spinner icon + opacity 0.72, `cursor: not-allowed`
- **Disabled:** bg `interactive/disabled`, text `interactive/disabled-fg`, `cursor: not-allowed`
- **Focus:** `outline: 2px solid var(--ant-border-focus)` + `outline-offset: 2px`

#### HeroUI Props

```tsx
<Button
  variant="solid | bordered | ghost | light | flat"
  color="primary | default | danger"
  size="sm | md | lg"
  isLoading={false}
  isDisabled={false}
  startContent={<Icon />}
  endContent={<Icon />}
  radius="sm | md | lg | full"
>
  Tạo bài viết
</Button>
```

---

### Badge

**Figma node:** `Badge` (id: `8:23`)  
**HeroUI:** `<Chip>`  
**CSS class:** `.ant-badge .ant-badge-{type}`

| Type | Background | Text/Dot | Dùng cho |
|------|-----------|----------|---------|
| `default` | `interactive` | `text/secondary` | Bản nháp |
| `primary` | `primary/100` | `primary/700` | Breaking news |
| `success` | `status/success/100` | `status/success/600` | Đã đăng |
| `warning` | `status/warning/100` | `status/warning/600` | Chờ duyệt |
| `danger`  | `status/error/100`   | `status/error/600`   | Từ chối |
| `info`    | `status/info/100`    | `status/info/600`    | Lên lịch |
| `dark`    | `surface/inverse`    | `text/inverse`       | Nổi bật |

Anatomy: `[dot 6px] + [label text]`. Dot màu = badge type color 500.

---

### Tag (Pill)

**CSS class:** `.ant-tag .ant-tag-{type}`

| Type | Background | Text | Border |
|------|-----------|------|--------|
| `default` | `surface/subtle` | `text/secondary` | `border/subtle` |
| `active`  | `primary/100`    | `primary/700`    | `primary/200` |

Dùng cho: category label, keyword, filter chip. Radius = `radius/full` (pill shape).

---

### Avatar

**Figma node:** `Avatar` (id: `8:84`)  
**HeroUI:** `<Avatar>`, `<AvatarGroup>`  
**CSS class:** `.ant-avatar .ant-avatar-{size} .ant-avatar-{color}`

#### Sizes

| Size | Dimension | Font size |
|------|-----------|-----------|
| `xs` | 24×24px | 9px |
| `sm` | 32×32px | 11px |
| `md` | 40×40px | 14px |
| `lg` | 48×48px | 17px |
| `xl` | 56×56px | 20px |

#### Color Presets (6 màu chuẩn)

| Class | Hex | Dùng cho |
|-------|-----|---------|
| `.ant-avatar-ink`    | `#1A1C21` | User mặc định |
| `.ant-avatar-ember`  | `primary/500` | — |
| `.ant-avatar-green`  | `#22A05E` | — |
| `.ant-avatar-blue`   | `#2479D5` | — |
| `.ant-avatar-amber`  | `#D4860F` | — |
| `.ant-avatar-violet` | `#7C3AED` | — |

**AvatarGroup:** overlap `margin-left: -8px`, border `2px solid surface/base`.

---

### Input & Form

**Figma node:** `Input` (id: `8:105`)  
**HeroUI:** `<Input>`, `<Textarea>`, `<Select>`  
**CSS class:** `.ant-input-root .ant-input`

#### States

| State | Border | Box Shadow | Cursor |
|-------|--------|-----------|--------|
| Default | `border/default` | none | text |
| Hover | `border/strong` | none | text |
| Focus | `primary/500` | `0 0 0 3px rgba(primary/500, 15%)` | text |
| Error | `status/error/500` | `0 0 0 3px rgba(DC2626, 12%)` | text |
| Disabled | `border/subtle` | none | not-allowed |

**Label:** luôn visible phía trên input. Không dùng placeholder thay label.  
**Height:** 36px. **Radius:** `radius/md` (6px). **Font size:** 13px.  
**Hint text:** 11px, màu `text/tertiary`. Error hint màu `status/error/600`.

---

### Card

**Figma node:** `Card` (id: `12:35`)  
**HeroUI:** `<Card>`, `<CardHeader>`, `<CardBody>`, `<CardFooter>`  
**CSS class:** `.ant-card .ant-card-header .ant-card-body .ant-card-footer`

| Part | Style |
|------|-------|
| Container | `background: surface/raised`, `border: 1px solid border/subtle`, `radius/lg` (10px) |
| Header | `padding: sp/3 sp/5`, `border-bottom: 1px solid border/subtle` |
| Body | `padding: sp/4 sp/5` |
| Footer | `padding: sp/3 sp/5`, `border-top: 1px solid border/subtle` |

Hover elevation: thêm `shadow/md` khi hover (`.ant-card-hover`).

#### Variants

| Type | Description |
|------|-------------|
| **Article** | Badge status + date header · Heading + excerpt body · Author + tag footer |
| **Stat** | Label + số lớn left · Delta badge right · Height 72px |
| **Action** | Title + description + button row |

---

### Alert

**Figma node:** `Alert` (id: `13:26`)  
**HeroUI:** `<Alert>`  
**CSS class:** `.ant-alert .ant-alert-{type}`

| Type | Background | Border | Text | Icon |
|------|-----------|--------|------|------|
| `info`    | `status/info/100`    | `#BDD8F8` | `status/info/600`    | ℹ |
| `success` | `status/success/100` | `#A3DBBF` | `status/success/600` | ✓ |
| `warning` | `status/warning/100` | `#F5D08E` | `status/warning/600` | ⚠ |
| `danger`  | `status/error/100`   | `#FCA5A5` | `status/error/600`   | ✕ |

Anatomy: `[icon 18×18] + [content: title 13px SemiBold + desc 12px opacity 0.85]`

---

### Toggle (Switch)

**Figma node:** `Toggle` (id: `14:10`)  
**HeroUI:** `<Switch>`  
**CSS class:** `.ant-toggle .ant-toggle-track .ant-toggle-thumb`

| State | Track color |
|-------|------------|
| On — enabled | `primary/500` |
| Off — enabled | `border/default` |
| Any — disabled | `border/default` + `opacity: 0.5` |

Thumb: 16×16px white circle, `box-shadow: 0 1px 3px rgba(0,0,0,0.18)`.  
Track: 40×22px, `radius/full`.  
Transition: `background 0.2s`, thumb `left 0.18s`.

---

### Checkbox

**Figma node:** `Checkbox` (id: `14:38`)  
**HeroUI:** `<Checkbox>`  
**CSS class:** `.ant-checkbox .ant-checkbox-box`

| State | Box style |
|-------|----------|
| Unchecked | `bg: surface/raised`, `border: 1.5px solid border/default`, `radius/sm` |
| Checked | `bg: primary/500`, `border: none`, checkmark white `✓` |
| Disabled | `opacity: 0.5` |

---

### Radio

**Figma node:** `Radio` (id: `14:45`)  
**HeroUI:** `<RadioGroup>`  
**CSS class:** `.ant-radio .ant-radio-circle`

| State | Circle style |
|-------|-------------|
| Unselected | `bg: surface/raised`, `border: 1.5px solid border/default` |
| Selected | `bg: primary/500`, `border: none`, inner dot 6×6px white |
| Disabled | `opacity: 0.5` |

---

### Table

**Figma node:** `Table Row` (id: `15:104`)  
**HeroUI:** `<Table>`  
**CSS class:** `.ant-table-wrapper .ant-table`

| Part | Style |
|------|-------|
| Wrapper | `border: 1px solid border/subtle`, `radius/lg`, `overflow: hidden` |
| `<thead> tr` | `background: surface/subtle`, `border-bottom: 1px solid border/subtle` |
| `<th>` | `font: 10px/700 label`, `letter-spacing: 0.08em`, `uppercase`, `color: text/tertiary` |
| `<td>` | `padding: 10px 12px`, `border-bottom: 1px solid border/subtle` |
| Alt row (even) | `background: surface/subtle` |
| Hover row | `background: primary/50` |

Row status badge mapping: `published → success`, `pending → warning`, `draft → default`, `scheduled → info`, `rejected → danger`.

---

### Skeleton

**Figma node:** `Skeleton` (id: `16:14`)  
**HeroUI:** `<Skeleton>`  
**CSS class:** `.ant-skeleton`

Màu fill: `border/subtle` với shimmer animation:
```css
background: linear-gradient(90deg, border/subtle 25%, surface/subtle 50%, border/subtle 75%);
background-size: 200% 100%;
animation: shimmer 1.4s infinite;
```
Shape phải khớp với layout thật để tránh layout shift. Circle: thêm `.ant-skeleton-circle`.

---

### Modal

**Figma node:** `Modal/Default`  
**HeroUI:** `<Modal>`  
**CSS class:** `.ant-modal-overlay .ant-modal`

| Part | Style |
|------|-------|
| Overlay | `background: rgba(13,14,16,0.48)`, `position: fixed inset-0` |
| Modal | `bg: surface/raised`, `radius/lg`, `shadow/lg`, `max-width: 480px` |
| Header | `padding: sp/4 sp/6`, `border-bottom: border/subtle` |
| Body | `padding: sp/5 sp/6`, `color: text/secondary`, `font: text-sm` |
| Footer | `padding: sp/4 sp/6`, `border-top: border/subtle`, `justify: flex-end` |

Animation: `scale(0.96) → scale(1)` + `opacity: 0 → 1` trong 180ms.

---

### Drawer

**Figma node:** `Drawer/Right`  
**CSS class:** `.ant-drawer`

| Part | Style |
|------|-------|
| Container | `bg: surface/raised`, `border-left: 1px solid border/subtle`, `shadow/lg` |
| Width | 400px |
| Header | `padding: sp/4 sp/6`, `border-bottom: border/subtle` |
| Body | `padding: sp/6`, item spacing `sp/5` |
| Footer | `padding: sp/4 sp/6`, `border-top: border/subtle` |

---

### Toast

**Figma node:** `Toast` (id: `21:35`)  
**CSS class:** `.ant-toast .ant-toast-{type}`

| Part | Style |
|------|-------|
| Container | `bg: surface/raised`, `border: 1px solid border/subtle`, `radius/lg`, `shadow/lg` |
| Width | `min: 300px, max: 400px` |
| Position | `fixed bottom-6 right-6` |
| Stack | `flex-direction: column-reverse`, `gap: sp/2` |

Dot màu theo type: success → `#22A05E`, warning → `#D4860F`, error → `#DC2626`, info → `#2479D5`.  
Animation in: `translateX(16px) → none` + `opacity: 0 → 1` trong 200ms.

---

### Navigation Sidebar

**Figma node:** `Sidebar/Main`  
**CSS class:** `.ant-nav .ant-nav-item .ant-nav-item-active`

| State | Style |
|-------|-------|
| Default | `color: text/secondary`, `font: 400`, `background: transparent` |
| Hover | `background: interactive`, `color: text/primary` |
| Active | `background: primary/50`, `color: primary/500`, `font: 600`, `border-right: 2px solid primary/500` |

Section label: `10px/700 Bold`, `letter-spacing: 0.1em`, `uppercase`, `color: text/tertiary`.

---

### Breadcrumb

**CSS class:** `.ant-breadcrumb .ant-breadcrumb-item .ant-breadcrumb-current`

Item link: `color: primary/500`, `text-decoration: underline`.  
Current (last): `color: text/primary`, `font: 500`, no underline.  
Separator `/`: `color: text/disabled`, `padding: 0 sp/2`.

---

### Pagination

**HeroUI:** `<Pagination>`  
**CSS class:** `.ant-pagination .ant-page-btn .ant-page-btn-active`

| State | Style |
|-------|-------|
| Default | `bg: surface/raised`, `border: 1px solid border/subtle`, `color: text/secondary` |
| Hover | `bg: interactive`, `border-color: border/default` |
| Active | `bg: primary/500`, `border-color: primary/500`, `color: white`, `font: 700` |
| Disabled | `opacity: 0.4`, `cursor: not-allowed` |

Size: 34×34px, `radius/md`.

---

### Empty State

**CSS class:** `.ant-empty .ant-empty-icon .ant-empty-title .ant-empty-desc`

| Part | Style |
|------|-------|
| Icon container | 56×56px circle, `bg: primary/100` |
| Title | `text-lg/700`, `color: text/primary` |
| Description | `text-sm`, `color: text/secondary`, `max-width: 320px`, centered |
| CTA button | `variant: solid`, `size: md` |

---

### Tooltip

**HeroUI:** `<Tooltip>`  
**CSS class:** `.ant-tooltip`

Container: `bg: surface/inverse` (#1A1C21 light / #FFFFFF dark), `color: text/inverse`, `radius/md`, `padding: 6px 10px`, `font: 12px/Regular`.  
Shadow: `shadow/md`.  
Arrow: 8×4px triangle.

---

## Layout

| Token | Value |
|-------|-------|
| Container max width | 1280px |
| Container padding desktop | 48px |
| Container padding mobile | 20px |
| Sidebar width | 224px |
| Topbar height | 52–56px |
| Grid columns | 12 |
| Grid gap | 24px |

### Breakpoints

| Breakpoint | Width |
|-----------|-------|
| Mobile | 375px |
| Tablet | 768px |
| Desktop small | 1024px |
| Desktop | 1280px |
| Desktop wide | 1440px |

---

## Theme Integration

### CSS Setup

```css
/* Import once in app root */
@import 'antcms-ds/styles/antcms.css';
@import 'antcms-ds/styles/components.css';
```

### React Hook

```tsx
import { useTheme } from 'antcms-ds/utils/useTheme';

const { theme, mode, isDark, setTheme, toggleMode } = useTheme();
// Persists to localStorage, respects prefers-color-scheme
```

### HeroUI Config

```ts
// heroui.config.ts
heroui({
  themes: {
    'antcms-light': {
      extend: 'light',
      colors: {
        primary: { DEFAULT: '#FE5B11', 500: '#FE5B11' },
        focus: '#FE5B11',
        background: '#F5F6F8',
        foreground: '#1A1C21',
      },
      layout: {
        radius: { small: '4px', medium: '6px', large: '10px' },
      },
    },
  },
})
```

---

## Figma Code Connect

12 components đã được publish Code Connect. Khi designer click vào component trong Dev Mode, tab Code sẽ hiển thị đúng React/CSS code.

| Component | Figma Node | Code Connect File |
|-----------|-----------|-------------------|
| Button | `7:44` | `figma/Button.figma.tsx` |
| Badge | `8:23` | `figma/Components.figma.tsx` |
| Avatar | `8:84` | `figma/Components.figma.tsx` |
| Input | `8:105` | `figma/Components.figma.tsx` |
| Card | `12:35` | `figma/Components.figma.tsx` |
| Alert | `13:26` | `figma/Components.figma.tsx` |
| Toggle | `14:10` | `figma/Components.figma.tsx` |
| Checkbox | `14:38` | `figma/Components.figma.tsx` |
| Radio | `14:45` | `figma/Components.figma.tsx` |
| Table Row | `15:104` | `figma/Components.figma.tsx` |
| Skeleton | `16:14` | `figma/Components.figma.tsx` |
| Toast | `21:35` | `figma/Components.figma.tsx` |

**Publish:**
```bash
export FIGMA_ACCESS_TOKEN=figd_xxxx
npx figma connect publish
```

---

## Do's and Don'ts

### Do's

1. **Dùng CSS variable `--ant-*` cho tất cả màu sắc.** Không hardcode hex — dark mode và theme switching sẽ tự hoạt động.
2. **Dùng `primary/500` duy nhất cho primary action.** Không dùng primary color làm decoration hay background section.
3. **Dùng border thay shadow để phân tầng card.** `border: 1px solid var(--ant-border-subtle)` tạo depth đúng với visual language của AntCMS.
4. **Label luôn visible phía trên input.** Không thay label bằng placeholder — accessibility và UX đều quan trọng hơn tiết kiệm không gian.
5. **Focus ring phải visible.** Mọi interactive element cần `:focus-visible { outline: 2px solid var(--ant-border-focus); }`.
6. **Hover row table dùng `primary/50`** (#FFF7F3) — subtle enough, on-brand.
7. **Badge "Breaking" dùng `primary` type** — không dùng danger. Breaking news là urgent nhưng không phải error.

### Don'ts

1. **Không dùng shadow trên card thông thường.** Shadow chỉ cho modal, drawer, dropdown. Card phân tầng bằng border.
2. **Không dùng 2 màu primary accent trong cùng một view.** Chỉ 1 element được mang màu primary tại 1 thời điểm — nếu không mọi thứ đều "primary" = không có gì nổi bật.
3. **Không dùng weight 700+ cho body text.** Sẽ phá vỡ cảm giác editorial clean. Bold chỉ dùng cho heading và button.
4. **Không invert màu để làm dark mode.** Dark mode có token riêng cho từng semantic token — dùng đúng system.
5. **Không tự ý thêm màu ngoài token.** Palette được thiết kế để cân bằng — màu ngoài hệ thống sẽ phá vỡ tổng thể.
6. **Không dùng `radius/full` (pill) cho button.** Button dùng `radius/md` (6px). Pill shape dành cho badge, toggle, avatar.
7. **Không center text trong table cell.** Table dùng left-align cho mọi cell. Center chỉ dùng cho hero text và short CTA.
8. **Không đặt font-size dưới 12px.** Minimum readable size cho Vietnamese text với đầy đủ dấu là 12px.

---

## File Structure

```
antcms-ds/
├── tokens/
│   └── index.ts              # Design tokens TypeScript
├── styles/
│   ├── antcms.css            # CSS Variables master — import once
│   └── components.css        # Component styles
├── components/
│   └── button/
│       ├── Button.tsx        # React component
│       └── button.css        # Component CSS
├── utils/
│   └── useTheme.ts           # Dark/Light + Theme hook
├── figma/
│   ├── Button.figma.tsx      # Code Connect
│   └── Components.figma.tsx  # Code Connect
├── figma.config.json
└── CLAUDE.md                 # AI agent integration guide
```

---

## Tailwind CSS Configuration

### Version Support

AntCMS DS tương thích với **Tailwind CSS v3.4+** và **Tailwind CSS v4.x**. Config dưới đây cho v3. Xem section riêng cho v4 `@theme`.

### tailwind.config.ts (v3 — production ready)

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss';
import { heroui } from '@heroui/react';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: ['selector', '[data-mode="dark"]'],
  theme: {
    // ── Override defaults completely ──────────────────────
    screens: {
      sm:  '640px',   // tablet portrait
      md:  '768px',   // tablet landscape
      lg:  '1024px',  // desktop small
      xl:  '1280px',  // desktop
      '2xl': '1440px', // wide desktop
    },
    extend: {
      // ── Colors ──────────────────────────────────────────
      colors: {
        // Ink Scale
        ink: {
          950: '#0D0E10', 900: '#1A1C21', 800: '#2C2F38',
          700: '#3F4451', 600: '#565C6B', 500: '#737A8C',
          400: '#939BAD', 300: '#B5BBCA', 200: '#D4D8E2',
          100: '#EAECF0', 50:  '#F5F6F8',
        },
        // Orange Ember (default primary)
        ember: {
          700: '#C23D00', 600: '#E04800', 500: '#FE5B11',
          400: '#FF7A3D', 300: '#FF9E6E', 200: '#FFCFB3',
          100: '#FFF0E8', 50:  '#FFF7F3',
        },
        // Semantic — CSS variables (auto dark/light)
        surface: {
          base:    'var(--ant-surface-base)',
          subtle:  'var(--ant-surface-subtle)',
          raised:  'var(--ant-surface-raised)',
          overlay: 'var(--ant-surface-overlay)',
          inverse: 'var(--ant-surface-inverse)',
        },
        anttext: {
          primary:   'var(--ant-text-primary)',
          secondary: 'var(--ant-text-secondary)',
          tertiary:  'var(--ant-text-tertiary)',
          disabled:  'var(--ant-text-disabled)',
          inverse:   'var(--ant-text-inverse)',
        },
        border: {
          subtle:  'var(--ant-border-subtle)',
          default: 'var(--ant-border-default)',
          strong:  'var(--ant-border-strong)',
          focus:   'var(--ant-border-focus)',
        },
        // Status
        success: { DEFAULT: '#22A05E', bg: '#E8F7EF', fg: '#1A7F4B' },
        warning: { DEFAULT: '#D4860F', bg: '#FEF5E4', fg: '#9A5B0A' },
        danger:  { DEFAULT: '#DC2626', bg: '#FEE2E2', fg: '#B91C1C' },
        info:    { DEFAULT: '#2479D5', bg: '#EBF4FF', fg: '#1D60A8' },
        // Primary (CSS var — switches with theme)
        primary: {
          DEFAULT: 'var(--ant-primary-500)',
          50:  'var(--ant-primary-50)',
          100: 'var(--ant-primary-100)',
          200: 'var(--ant-primary-200)',
          300: 'var(--ant-primary-300)',
          400: 'var(--ant-primary-400)',
          500: 'var(--ant-primary-500)',
          600: 'var(--ant-primary-600)',
          700: 'var(--ant-primary-700)',
        },
      },

      // ── Typography ──────────────────────────────────────
      fontFamily: {
        sans: ['var(--ant-font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--ant-font-mono)', 'Courier New', 'monospace'],
      },
      fontSize: {
        'xs':   ['0.75rem',   { lineHeight: '1.5',  letterSpacing: '0' }],
        'sm':   ['0.8125rem', { lineHeight: '1.5',  letterSpacing: '0' }],
        'md':   ['0.875rem',  { lineHeight: '1.5',  letterSpacing: '0' }],
        'base': ['0.9375rem', { lineHeight: '1.6',  letterSpacing: '0' }],
        'lg':   ['1rem',      { lineHeight: '1.5',  letterSpacing: '-0.01em' }],
        'xl':   ['1.125rem',  { lineHeight: '1.4',  letterSpacing: '-0.01em' }],
        '2xl':  ['1.25rem',   { lineHeight: '1.35', letterSpacing: '-0.02em' }],
        '3xl':  ['1.5rem',    { lineHeight: '1.3',  letterSpacing: '-0.02em' }],
        '4xl':  ['1.875rem',  { lineHeight: '1.2',  letterSpacing: '-0.03em' }],
      },
      fontWeight: {
        light:     '300',
        normal:    '400',
        medium:    '500',
        semibold:  '600',
        bold:      '700',
        extrabold: '800',
      },

      // ── Spacing (4px base) ──────────────────────────────
      spacing: {
        '1':  '4px',  '2':  '8px',  '3':  '12px', '4':  '16px',
        '5':  '20px', '6':  '24px', '8':  '32px',  '10': '40px',
        '12': '48px', '16': '64px', '20': '80px',  '24': '96px',
      },

      // ── Border Radius ───────────────────────────────────
      borderRadius: {
        none: '0px',
        sm:   '4px',
        md:   '6px',
        lg:   '10px',
        xl:   '16px',
        full: '9999px',
        DEFAULT: '6px',
      },

      // ── Box Shadows ─────────────────────────────────────
      boxShadow: {
        sm: '0 1px 2px rgba(13,14,16,0.06)',
        md: '0 2px 8px rgba(13,14,16,0.08), 0 0 0 1px rgba(13,14,16,0.04)',
        lg: '0 8px 24px rgba(13,14,16,0.10), 0 0 0 1px rgba(13,14,16,0.04)',
        none: 'none',
      },

      // ── Layout ──────────────────────────────────────────
      maxWidth: {
        container: '1280px',
        sidebar:   '224px',
        modal:     '480px',
        drawer:    '400px',
      },
      height: {
        topbar: '52px',
      },

      // ── Transitions ─────────────────────────────────────
      transitionDuration: {
        fast:   '120ms',
        normal: '200ms',
        slow:   '240ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease',
      },

      // ── Z-index ─────────────────────────────────────────
      zIndex: {
        topbar:   '100',
        sidebar:  '90',
        dropdown: '200',
        modal:    '300',
        toast:    '400',
        tooltip:  '500',
      },
    },
  },
  plugins: [
    heroui(),
    // Custom plugin: map CSS variables as Tailwind utilities
    function({ addUtilities, addBase, theme }: any) {
      // Base: inject CSS variable declarations
      addBase({
        ':root': {
          '--ant-font-sans': "'Be Vietnam Pro', system-ui, sans-serif",
          '--ant-font-mono': "'DM Mono', monospace",
        },
      });
      // Utility: text color aliases
      addUtilities({
        '.text-primary':   { color: 'var(--ant-text-primary)' },
        '.text-secondary': { color: 'var(--ant-text-secondary)' },
        '.text-tertiary':  { color: 'var(--ant-text-tertiary)' },
        '.text-disabled':  { color: 'var(--ant-text-disabled)' },
        // Surface utilities
        '.bg-surface':         { backgroundColor: 'var(--ant-surface-base)' },
        '.bg-surface-subtle':  { backgroundColor: 'var(--ant-surface-subtle)' },
        '.bg-surface-raised':  { backgroundColor: 'var(--ant-surface-raised)' },
        // Focus ring
        '.ring-focus': {
          outline: '2px solid var(--ant-border-focus)',
          outlineOffset: '2px',
        },
        // Touch target minimum
        '.touch-target': {
          minWidth:  '44px',
          minHeight: '44px',
        },
        // Editorial scrollbar
        '.scrollbar-editorial': {
          scrollbarWidth: 'thin',
          scrollbarColor: 'var(--ant-border-default) var(--ant-surface-subtle)',
        },
      });
    },
  ],
};

export default config;
```

### Tailwind v4 — @theme block

Nếu dùng Tailwind CSS v4 (`@import "tailwindcss"`), map tokens qua `@theme`:

```css
/* globals.css */
@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=DM+Mono:wght@400;500&display=swap');

@theme {
  /* Colors */
  --color-ink-950: #0D0E10;
  --color-ink-900: #1A1C21;
  --color-ink-800: #2C2F38;
  --color-ink-700: #3F4451;
  --color-ink-600: #565C6B;
  --color-ink-500: #737A8C;
  --color-ink-400: #939BAD;
  --color-ink-300: #B5BBCA;
  --color-ink-200: #D4D8E2;
  --color-ink-100: #EAECF0;
  --color-ink-50:  #F5F6F8;

  --color-ember-500: #FE5B11;
  --color-ember-100: #FFF0E8;
  --color-ember-50:  #FFF7F3;

  --color-primary: var(--ant-primary-500);

  /* Fonts */
  --font-sans: 'Be Vietnam Pro', system-ui, sans-serif;
  --font-mono: 'DM Mono', monospace;

  /* Spacing */
  --spacing-1:  4px;  --spacing-2:  8px;  --spacing-3:  12px;
  --spacing-4:  16px; --spacing-5:  20px; --spacing-6:  24px;
  --spacing-8:  32px; --spacing-10: 40px; --spacing-12: 48px;
  --spacing-16: 64px; --spacing-20: 80px; --spacing-24: 96px;

  /* Radius */
  --radius-sm:   4px;
  --radius-md:   6px;
  --radius-lg:   10px;
  --radius-xl:   16px;
  --radius-full: 9999px;

  /* Breakpoints */
  --breakpoint-sm:  640px;
  --breakpoint-md:  768px;
  --breakpoint-lg:  1024px;
  --breakpoint-xl:  1280px;
  --breakpoint-2xl: 1440px;
}
```

### Tailwind Class Reference — Component Mapping

Quick reference: Figma token → Tailwind class

| Figma Token | Tailwind Class (v3) |
|------------|-------------------|
| `ink/900` text | `text-ink-900` |
| `primary/500` bg | `bg-primary-500` hoặc `bg-primary` |
| `border/subtle` | `border border-border-subtle` |
| `surface/raised` | `bg-surface-raised` |
| `radius/md` | `rounded-md` |
| `radius/lg` | `rounded-lg` |
| `shadow/md` | `shadow-md` |
| `sp/4` padding | `p-4` |
| `sp/6` padding | `p-6` |
| `text-sm` | `text-sm` |
| `font-semibold` | `font-semibold` |
| focus ring | `focus-visible:ring-focus` |

---

## Responsive Design

### Mobile-First Approach

AntCMS dùng **mobile-first** — viết style cho mobile trước, override ở breakpoint lớn hơn.

```tsx
// ✅ Đúng — mobile first
<div className="px-5 md:px-8 lg:px-12">

// ❌ Sai — desktop first
<div className="px-12 lg:px-8 md:px-5">
```

### Breakpoint Strategy

| Breakpoint | Token | Width | Target device | Tailwind prefix |
|-----------|-------|-------|--------------|-----------------|
| Default | — | 0px+ | Mobile portrait | (none) |
| sm | `--breakpoint-sm` | 640px+ | Mobile landscape / small tablet | `sm:` |
| md | `--breakpoint-md` | 768px+ | Tablet | `md:` |
| lg | `--breakpoint-lg` | 1024px+ | Desktop small / laptop | `lg:` |
| xl | `--breakpoint-xl` | 1280px+ | Desktop | `xl:` |
| 2xl | `--breakpoint-2xl` | 1440px+ | Wide desktop | `2xl:` |

### Container System

```tsx
// Standard container
<div className="mx-auto max-w-container px-5 md:px-8 lg:px-12">

// Full-width với padding
<div className="w-full px-5 md:px-10 lg:px-12">

// Content + sidebar layout
<div className="flex min-h-screen">
  {/* Sidebar — hidden mobile, fixed desktop */}
  <aside className="hidden lg:flex lg:w-[224px] lg:flex-shrink-0 lg:flex-col">
    {/* nav */}
  </aside>
  {/* Main */}
  <main className="flex-1 min-w-0 p-5 md:p-8 lg:p-10">
    {/* content */}
  </main>
</div>
```

### Fluid Typography

Heading scale co giãn theo viewport:

```css
/* Hero heading */
.heading-display {
  font-size: clamp(1.5rem, 4vw, 1.875rem);   /* 24px → 30px */
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
}

/* Page title */
.heading-page {
  font-size: clamp(1.25rem, 3vw, 1.5rem);    /* 20px → 24px */
  font-weight: 700;
  letter-spacing: -0.02em;
}
```

---

## Responsive Component Behavior

### Navigation Sidebar

| Breakpoint | Behavior |
|-----------|---------|
| Mobile (< lg) | Ẩn hoàn toàn. Thay bằng hamburger menu → Drawer overlay |
| Desktop (≥ lg) | Fixed sidebar 224px bên trái |

```tsx
// Sidebar responsive pattern
<aside className={cn(
  // Mobile: drawer overlay
  "fixed inset-y-0 left-0 z-40 w-[280px] bg-surface-raised",
  "transform transition-transform duration-200",
  isOpen ? "translate-x-0" : "-translate-x-full",
  // Desktop: always visible, no transform
  "lg:relative lg:translate-x-0 lg:w-[224px] lg:z-auto",
)}>
```

### Topbar

| Breakpoint | Behavior |
|-----------|---------|
| Mobile | Logo + hamburger. Hides non-essential items |
| Tablet+ | Logo + navigation + theme/user controls |

```tsx
<nav className="h-[52px] px-4 md:px-6 flex items-center justify-between sticky top-0 z-topbar">
  <div className="flex items-center gap-3">
    <button className="lg:hidden p-2 touch-target">☰</button>
    <Logo />
  </div>
  {/* Desktop controls */}
  <div className="hidden md:flex items-center gap-2">
    <ThemeSwitcher />
    <ModeToggle />
  </div>
</nav>
```

### Table → Card List (Mobile)

Table không hiển thị tốt trên mobile. Dùng pattern card list thay thế:

```tsx
{/* Desktop: table */}
<div className="hidden md:block">
  <table className="ant-table">...</table>
</div>

{/* Mobile: card list */}
<div className="md:hidden space-y-3">
  {rows.map(row => (
    <div className="ant-card p-4">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-sm font-semibold text-ink-900 line-clamp-2">
          {row.title}
        </h3>
        <Badge type={row.status}>{row.statusLabel}</Badge>
      </div>
      <div className="flex items-center gap-2 text-sm text-ink-600">
        <Avatar size="xs">{row.initials}</Avatar>
        {row.author}
      </div>
    </div>
  ))}
</div>
```

### Modal → Bottom Sheet (Mobile)

```tsx
<div className={cn(
  "fixed z-modal bg-surface-raised",
  // Mobile: full-width bottom sheet
  "inset-x-0 bottom-0 rounded-t-xl max-h-[90vh]",
  // Tablet+: centered modal
  "md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2",
  "md:rounded-lg md:w-full md:max-w-modal md:max-h-auto",
)}>
```

### Card Grid

```tsx
{/* Responsive grid: 1 col → 2 col → 3 col */}
<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
  <Card />
</div>

{/* Stat cards: 1 → 2 → 3 → 4 col */}
<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  <StatCard />
</div>
```

### Form Layout

```tsx
{/* Single column mobile, 2-col tablet+ */}
<form className="space-y-4 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
  <div className="md:col-span-2">
    <Input label="Tiêu đề bài viết" />
  </div>
  <Input label="Tác giả" />
  <Input label="Danh mục" />
  <div className="md:col-span-2">
    <Textarea label="Mô tả SEO" />
  </div>
</form>
```

### Toast Position

```css
/* Mobile: full width bottom */
.ant-toast-container {
  position: fixed;
  bottom: max(env(safe-area-inset-bottom), 1.5rem);
  left: 1rem;
  right: 1rem;
}

/* Tablet+: bottom right floating */
@media (min-width: 640px) {
  .ant-toast-container {
    left: auto;
    right: 1.5rem;
    width: 400px;
  }
}
```

### Pagination — Simplified Mobile

```tsx
{/* Desktop: full pagination */}
<div className="hidden sm:flex">
  <Pagination total={total} page={page} />
</div>

{/* Mobile: prev/next only */}
<div className="flex sm:hidden justify-between items-center">
  <Button variant="bordered" size="sm" isDisabled={page <= 1}
    onClick={() => setPage(p => p - 1)}>← Trang trước</Button>
  <span className="text-sm text-ink-500">{page} / {totalPages}</span>
  <Button variant="bordered" size="sm" isDisabled={page >= totalPages}
    onClick={() => setPage(p => p + 1)}>Trang sau →</Button>
</div>
```

---

## Browser & Platform Support

### Support Matrix

| Browser | Version | Support | Notes |
|---------|---------|---------|-------|
| Chrome | 90+ | ✅ Full | Baseline target |
| Edge (Chromium) | 90+ | ✅ Full | Same engine as Chrome |
| Firefox | 90+ | ✅ Full | `color-mix()` từ v113 |
| Safari (macOS) | 14.1+ | ✅ Full | CSS Variables, `:focus-visible` từ 15.4 |
| Safari (iOS) | 14.5+ | ✅ Full | Xem quirks bên dưới |
| Samsung Internet | 14+ | ✅ Full | Chromium-based |
| Chrome (Android) | 90+ | ✅ Full | |
| Opera | 76+ | ✅ Full | Chromium-based |
| IE 11 | — | ❌ Không hỗ trợ | CSS Variables không chạy |

### CSS Features & Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge | Polyfill cần |
|---------|--------|---------|--------|------|-------------|
| CSS Custom Properties (Variables) | ✅ 49+ | ✅ 31+ | ✅ 9.1+ | ✅ 15+ | Không |
| `:focus-visible` | ✅ 86+ | ✅ 85+ | ✅ 15.4+ | ✅ 86+ | Không (graceful degradation OK) |
| `color-mix()` | ✅ 111+ | ✅ 113+ | ✅ 16.2+ | ✅ 111+ | Fallback hex nếu cần |
| `color-scheme` property | ✅ 81+ | ✅ 96+ | ✅ 13+ | ✅ 81+ | Không |
| `gap` trong Flexbox | ✅ 84+ | ✅ 63+ | ✅ 14.1+ | ✅ 84+ | Không |
| `clamp()` | ✅ 79+ | ✅ 75+ | ✅ 13.1+ | ✅ 79+ | Không |
| `aspect-ratio` | ✅ 88+ | ✅ 89+ | ✅ 15+ | ✅ 88+ | Không |
| `min()` / `max()` | ✅ 79+ | ✅ 75+ | ✅ 11.1+ | ✅ 79+ | Không |
| `env(safe-area-inset-*)` | ✅ 69+ | ✅ 65+ | ✅ 11+ | ✅ 79+ | Không |
| Container queries | ✅ 105+ | ✅ 110+ | ✅ 16+ | ✅ 105+ | Không |
| `scrollbar-*` CSS | ✅ 121+ | ✅ 64+ | ⚠ Partial | ✅ 121+ | `-webkit-` prefix Safari |

### CSS Reset — Cross-browser Baseline

```css
/* antcms-reset.css — include trước antcms.css */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  /* Ngăn text size tự điều chỉnh trên iOS sau rotate */
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  /* Smooth scrolling */
  scroll-behavior: smooth;
  /* Color scheme cho browser UI (scrollbar, form controls) */
  color-scheme: light;
  /* Tab size cho code blocks */
  tab-size: 2;
}

[data-mode="dark"] {
  color-scheme: dark;
}

body {
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

/* Remove list style khi có role */
ul[role="list"],
ol[role="list"] {
  list-style: none;
}

/* Image defaults */
img, picture, video, canvas, svg {
  display: block;
  max-width: 100%;
}

/* Form reset */
input, button, textarea, select {
  font: inherit;
  color: inherit;
}

/* No animation khi prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## iOS & Android Specifics

### iOS Safari Quirks

```css
/* 1. Ngăn input zoom trên iOS (font-size < 16px trigger zoom) */
input, select, textarea {
  font-size: max(16px, 1em); /* Minimum 16px on iOS */
}

/* Hoặc dùng transform scale thay vì font-size nhỏ */
.ant-input {
  font-size: 16px; /* Không zoom, nhưng scale visual nếu cần */
}

/* 2. Remove iOS input styling */
input, textarea, select, button {
  -webkit-appearance: none;
  appearance: none;
  border-radius: 0; /* iOS thêm border-radius mặc định */
}

/* 3. Remove tap highlight */
* {
  -webkit-tap-highlight-color: transparent;
}

/* 4. Safe area insets (iPhone notch / Dynamic Island) */
.ant-topbar {
  padding-top: env(safe-area-inset-top);
}

.ant-toast-container {
  bottom: max(env(safe-area-inset-bottom), 1.5rem);
}

.ant-bottom-nav {
  padding-bottom: env(safe-area-inset-bottom);
}

/* 5. Momentum scrolling */
.ant-sidebar,
.ant-modal-body,
.ant-drawer-body {
  -webkit-overflow-scrolling: touch;
  overflow-y: auto;
}

/* 6. Prevent rubber-band overscroll trên body */
html, body {
  overscroll-behavior: none;
}

/* Cho phép scroll bình thường trong scrollable containers */
.ant-sidebar,
.ant-content {
  overscroll-behavior: contain;
}
```

### Android Chrome Quirks

```css
/* 1. Scrollbar mỏng (không có -webkit- prefix Android) */
* {
  scrollbar-width: thin;
  scrollbar-color: var(--ant-border-default) var(--ant-surface-subtle);
}

/* 2. Remove autofill yellow background */
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0px 1000px var(--ant-surface-raised) inset;
  -webkit-text-fill-color: var(--ant-text-primary);
  transition: background-color 5000s ease-in-out 0s;
}

/* 3. Disable pull-to-refresh trên Android */
body {
  overscroll-behavior-y: contain;
}
```

### Touch Targets

Minimum touch target: **44×44px** (Apple HIG) / **48×48dp** (Material Design).

```tsx
// ✅ Button tự đủ touch target
<button className="h-[34px] min-w-[44px] px-4"> {/* h nhỏ nhưng min-h 44 */}

// ✅ Icon button — explicit touch target
<button className="touch-target flex items-center justify-center rounded-md">
  <Icon size={16} />
</button>

// ✅ Nav item — đủ height
<div className="py-[7px] px-5 min-h-[44px] flex items-center"> {/* 14px text + 15px*2 = 44 */}
```

```css
/* Utility class */
.touch-target {
  min-width:  44px;
  min-height: 44px;
}
```

### Viewport Meta Tag

**Bắt buộc** trong `<head>` để responsive hoạt động đúng:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
```

`viewport-fit=cover` cần thiết cho `env(safe-area-inset-*)` hoạt động trên iPhone.

---

## Accessibility (WCAG 2.1 AA)

### Color Contrast Ratios

WCAG 2.1 AA yêu cầu: **4.5:1** cho text thường · **3:1** cho large text (18px+ / 14px+ bold) và UI components.

| Combination | Background | Text/Icon | Ratio | Pass |
|------------|-----------|-----------|-------|------|
| Body text trên surface | `#F5F6F8` | `#1A1C21` | **14.5:1** | ✅ AAA |
| Secondary text trên surface | `#F5F6F8` | `#737A8C` | **4.6:1** | ✅ AA |
| Tertiary text trên surface | `#F5F6F8` | `#939BAD` | **3.1:1** | ⚠ AA Large only |
| Disabled text | `#F5F6F8` | `#B5BBCA` | **1.9:1** | ⚪ Exempt (disabled) |
| Button text trên primary | `#FE5B11` | `#FFFFFF` | **3.1:1** | ✅ AA (large text) |
| Badge text — Success | `#E8F7EF` | `#1A7F4B` | **5.9:1** | ✅ AA |
| Badge text — Warning | `#FEF5E4` | `#9A5B0A` | **5.1:1** | ✅ AA |
| Badge text — Error | `#FEE2E2` | `#B91C1C` | **5.8:1** | ✅ AA |
| Badge text — Info | `#EBF4FF` | `#1D60A8` | **6.0:1** | ✅ AA |
| Nav active — primary on primary-50 | `#FFF7F3` | `#FE5B11` | **3.2:1** | ✅ AA (14px bold) |
| **Dark mode:** Body text | `#0D0E10` | `#F5F6F8` | **15.1:1** | ✅ AAA |
| **Dark mode:** Secondary | `#0D0E10` | `#939BAD` | **5.8:1** | ✅ AA |

> ⚠ `primary/500` (#FE5B11) trên nền trắng đạt 3.1:1 — **chỉ đạt AA cho large text** (button 13px+bold). Không dùng làm màu text body nhỏ.

### Focus Management

```css
/* Global focus ring */
:focus-visible {
  outline: 2px solid var(--ant-border-focus);
  outline-offset: 2px;
  border-radius: var(--ant-radius-sm);
}

/* Remove focus ring khi dùng mouse (chỉ hiện khi keyboard) */
:focus:not(:focus-visible) {
  outline: none;
}

/* Đặc biệt cho button */
.ant-btn:focus-visible {
  outline: 2px solid var(--ant-border-focus);
  outline-offset: 2px;
}
```

### ARIA Roles — Component Reference

| Component | Role | Key ARIA attributes |
|-----------|------|---------------------|
| Button | `button` | `aria-disabled`, `aria-busy` (loading) |
| Input | `textbox` | `aria-label`, `aria-describedby` (hint/error), `aria-invalid` (error) |
| Toggle | `switch` | `aria-checked`, `aria-label` |
| Checkbox | `checkbox` | `aria-checked`, `aria-label` |
| Radio group | `radiogroup` + `radio` | `aria-checked`, `name` group |
| Alert | `alert` hoặc `status` | Auto-announce với `role="alert"` |
| Toast | `alert` + `aria-live="polite"` | `aria-atomic="true"` |
| Modal | `dialog` | `aria-modal="true"`, `aria-labelledby` |
| Navigation | `navigation` | `aria-label="Sidebar"` |
| Table | `table` | `scope="col"` trên `<th>` |
| Badge | `status` | — |

```tsx
// Ví dụ: Alert accessible
<div role="alert" aria-live="assertive" className="ant-alert ant-alert-danger">
  <span aria-hidden="true">✕</span>
  <div>
    <p className="ant-alert-title">Lỗi kết nối CDN</p>
    <p className="ant-alert-desc">Hình ảnh có thể bị ảnh hưởng.</p>
  </div>
</div>

// Toast container
<div
  aria-live="polite"
  aria-atomic="false"
  aria-label="Thông báo"
  className="ant-toast-container"
>
  {toasts.map(t => <Toast key={t.id} {...t} />)}
</div>
```

### Keyboard Navigation

| Component | Key | Action |
|-----------|-----|--------|
| Button | `Enter`, `Space` | Activate |
| Input | `Tab` | Move to next field |
| Toggle | `Space` | Toggle on/off |
| Checkbox | `Space` | Check/uncheck |
| Radio | `Arrow keys` | Select within group |
| Modal | `Escape` | Close |
| Dropdown | `Escape` | Close; `Arrow` | Navigate |
| Pagination | `Tab` + `Enter` | Navigate pages |

---

## Print Styles

Newsroom context — phóng viên và biên tập viên thường cần in bài viết.

```css
/* antcms-print.css */
@media print {
  /* Ẩn UI chrome */
  .ant-nav,
  .ant-topbar,
  .ant-sidebar,
  .ant-toast-container,
  .ant-modal-overlay,
  [role="navigation"],
  [data-no-print] {
    display: none !important;
  }

  /* Reset layout */
  body {
    background: #ffffff !important;
    color: #000000 !important;
    font-size: 12pt;
    font-family: Georgia, serif;
    line-height: 1.6;
  }

  /* Full width content */
  .ant-content,
  main {
    margin: 0 !important;
    padding: 0 !important;
    max-width: 100% !important;
    width: 100% !important;
  }

  /* Preserve card border */
  .ant-card {
    border: 1pt solid #ccc !important;
    box-shadow: none !important;
    break-inside: avoid;
  }

  /* Links — show URL */
  a[href]:after {
    content: " (" attr(href) ")";
    font-size: 0.8em;
    color: #555;
  }

  /* Headings */
  h1, h2, h3 {
    break-after: avoid;
    page-break-after: avoid;
  }

  /* Images */
  img {
    max-width: 100% !important;
    break-inside: avoid;
  }

  /* Tables */
  table {
    border-collapse: collapse;
    width: 100%;
  }
  th, td {
    border: 1pt solid #ccc;
    padding: 4pt 8pt;
  }

  /* Page breaks */
  .page-break-before { break-before: page; }
  .page-break-after  { break-after: page; }
  .no-break          { break-inside: avoid; }
}
```

---

## Performance

### Font Loading Strategy

```html
<!-- 1. Preconnect DNS trước — giảm latency -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- 2. Load với display=swap — không block render -->
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,600;0,700;1,400&family=DM+Mono:wght@400&display=swap&subset=vietnamese,latin" rel="stylesheet">

<!-- Chỉ load weight cần thiết: 400,600,700 (bỏ 300,500,800 để tiết kiệm) -->
```

**Next.js — font tối ưu nhất:**
```tsx
// layout.tsx — next/font zero layout shift
import { Be_Vietnam_Pro } from 'next/font/google';

const font = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '600', '700'],    // Chỉ load weight dùng đến
  display: 'swap',
  preload: true,
  variable: '--ant-font-sans',
  fallback: ['system-ui', 'sans-serif'],
});
```

### Tailwind Purge Configuration

```ts
// tailwind.config.ts — content paths phải đủ để purge đúng
content: [
  './src/**/*.{js,ts,jsx,tsx,mdx}',
  './app/**/*.{js,ts,jsx,tsx,mdx}',
  './components/**/*.{js,ts,jsx,tsx,mdx}',
  // HeroUI internal classes — KHÔNG purge
  './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
  // Nếu dùng dynamic class names — safelist
],
safelist: [
  // Badge types — có thể tạo dynamically
  { pattern: /^ant-badge-(default|primary|success|warning|danger|info|dark)$/ },
  // Alert types
  { pattern: /^ant-alert-(info|success|warning|danger)$/ },
  // Responsive utilities cần giữ
  'lg:hidden', 'md:hidden', 'sm:block',
],
```

### Bundle Size Budget

| Resource | Target | Limit |
|----------|--------|-------|
| Tailwind CSS (purged) | < 20KB gzip | 30KB |
| Component CSS | < 15KB gzip | 25KB |
| Be Vietnam Pro (wght 400,600,700) | < 80KB | 120KB |
| JS bundle (DS only) | < 10KB gzip | 20KB |

### Critical CSS

Inline CSS variables vào `<head>` để tránh FOUC (Flash of Unstyled Content):

```html
<head>
  <style>
    /* Critical: CSS variables phải có trước render đầu tiên */
    :root {
      --ant-surface-base: #ffffff;
      --ant-surface-subtle: #f5f6f8;
      --ant-text-primary: #1a1c21;
      --ant-primary-500: #fe5b11;
      --ant-font-sans: 'Be Vietnam Pro', system-ui, sans-serif;
    }
    [data-mode="dark"] {
      --ant-surface-base: #0d0e10;
      --ant-surface-subtle: #1a1c21;
      --ant-text-primary: #f5f6f8;
    }
    /* Prevent FOUC */
    html { visibility: hidden; }
    html.loaded { visibility: visible; }
  </style>
  <script>
    // Restore theme từ localStorage trước khi render
    const saved = localStorage.getItem('antcms-theme');
    if (saved) {
      const { theme, mode } = JSON.parse(saved);
      document.documentElement.dataset.theme = theme;
      document.documentElement.dataset.mode = mode;
    } else if (matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.dataset.mode = 'dark';
    }
    document.documentElement.classList.add('loaded');
  </script>
</head>
```

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| v1.1 | 2025 | Dark/Light mode · 4 Color Themes · 12 Code Connect components |
| v1.0 | 2025 | Initial release — Ink Scale · Be Vietnam Pro · HeroUI integration |
