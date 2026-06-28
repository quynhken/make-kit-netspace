# Design Tokens

> Version: 1.0.0
> Framework: Shadcn UI
> Compatible: Figma Variables · Tailwind CSS · Figma Make

---

# 1. Color

## Brand

* Primary
* Primary Foreground
* Secondary
* Secondary Foreground
* Accent
* Accent Foreground
* Muted
* Muted Foreground
* Destructive
* Destructive Foreground

---

## Neutral

* Background
* Foreground
* Surface
* Surface Hover
* Card
* Card Foreground
* Popover
* Popover Foreground

---

## Border

* Border
* Border Hover
* Input Border
* Ring

---

## Semantic

### Success

* Success
* Success Foreground

### Warning

* Warning
* Warning Foreground

### Error

* Error
* Error Foreground

### Info

* Info
* Info Foreground

---

## Chart

* Chart 1
* Chart 2
* Chart 3
* Chart 4
* Chart 5
* Chart 6
* Chart 7
* Chart 8

---

# 2. Typography

## Font Family

* Sans
* Serif
* Mono

---

## Font Size

| Token | Value |
| ----- | ----- |
| xs    | 12    |
| sm    | 14    |
| base  | 16    |
| lg    | 18    |
| xl    | 20    |
| 2xl   | 24    |
| 3xl   | 30    |
| 4xl   | 36    |
| 5xl   | 48    |

---

## Font Weight

* Regular (400)
* Medium (500)
* Semibold (600)
* Bold (700)

---

## Line Height

* Tight
* Normal
* Relaxed

---

## Letter Spacing

* Tight
* Normal
* Wide

---

# 3. Spacing

| Token | Value |
| ----- | ----- |
| 0     | 0     |
| 2     | 2     |
| 4     | 4     |
| 6     | 6     |
| 8     | 8     |
| 10    | 10    |
| 12    | 12    |
| 16    | 16    |
| 20    | 20    |
| 24    | 24    |
| 32    | 32    |
| 40    | 40    |
| 48    | 48    |
| 56    | 56    |
| 64    | 64    |
| 80    | 80    |
| 96    | 96    |
| 128   | 128   |
| 160   | 160   |

---

# 4. Radius

| Token | Value |
| ----- | ----- |
| none  | 0     |
| xs    | 2     |
| sm    | 4     |
| md    | 6     |
| lg    | 8     |
| xl    | 12    |
| 2xl   | 16    |
| full  | 9999  |

---

# 5. Shadow

* None
* XS
* SM
* MD
* LG
* XL
* 2XL
* Inner

---

# 6. Opacity

* 0%
* 5%
* 10%
* 20%
* 30%
* 40%
* 50%
* 60%
* 70%
* 80%
* 90%
* 100%

---

# 7. Border

## Width

* 0
* 1
* 2
* 4

## Style

* Solid
* Dashed
* Dotted

---

# 8. Motion

## Duration

* 75ms
* 150ms
* 300ms
* 500ms

## Easing

* Linear
* Ease In
* Ease Out
* Ease In Out

---

# 9. Elevation

* Level 0
* Level 1
* Level 2
* Level 3
* Level 4
* Level 5

---

# 10. Breakpoints

| Token   | Width |
| ------- | ----- |
| Mobile  | 320   |
| Tablet  | 768   |
| Laptop  | 1024  |
| Desktop | 1280  |
| Wide    | 1536  |

---

# 11. Z-index

* Base
* Dropdown
* Sticky
* Overlay
* Modal
* Popover
* Tooltip
* Toast

---

# 12. Icon Size

* 12
* 16
* 20
* 24
* 28
* 32
* 40
* 48

---

# 13. Grid

## Container

* XS
* SM
* MD
* LG
* XL
* 2XL

## Columns

* 2
* 4
* 6
* 8
* 12

## Gutter

* 8
* 12
* 16
* 24
* 32

---

# 14. Layout

## Sidebar

* Expanded Width
* Collapsed Width

## Navbar

* Height

## Header

* Height

## Footer

* Height

---

# 15. Component Tokens

## Button

* Height
* Radius
* Padding X
* Padding Y
* Gap

## Input

* Height
* Radius
* Padding X

## Select

* Height
* Radius

## Textarea

* Min Height

## Checkbox

* Size

## Radio

* Size

## Switch

* Width
* Height

## Card

* Radius
* Padding
* Gap

## Dialog

* Width
* Radius
* Padding

## Sheet

* Width

## Popover

* Radius

## Dropdown Menu

* Radius

## Tooltip

* Radius

## Toast

* Radius

## Badge

* Height
* Radius

## Avatar

* XS
* SM
* MD
* LG
* XL

## Table

* Header Height
* Row Height
* Cell Padding

---

# Figma Variables Structure

```text
Primitive
├── Color
├── Typography
├── Spacing
├── Radius
├── Shadow
├── Opacity

Semantic
├── Background
├── Foreground
├── Primary
├── Secondary
├── Accent
├── Success
├── Warning
├── Error
├── Border
└── Surface

Layout
├── Grid
├── Container
├── Breakpoints
├── Motion
└── Z-index

Components
├── Button
├── Input
├── Select
├── Checkbox
├── Radio
├── Switch
├── Card
├── Dialog
├── Sheet
├── Popover
├── Tooltip
├── Table
├── Avatar
├── Badge
└── Toast
```
