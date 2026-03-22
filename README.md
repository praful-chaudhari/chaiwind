# ☕ ChaiWind CSS

A utility-first CSS engine that reads your HTML classes and applies inline styles at runtime. No build step. No config. No NPM. Just add a `chai-` prefix and go.

---

## Getting Started

Drop the script into your HTML file and start using `chai-` classes:

```html
<script src="chaiwind.js"></script>

<div class="chai-flex chai-gap-4 chai-p-6 chai-bg-[#1c0f05]">
    <h1 class="chai-fs-6 chai-fw-[800] chai-text-[#f5a623]">Hello, ChaiWind</h1>
    <p class="chai-fs-3 chai-text-[#9b6b3a] chai-mt-2">Styled with zero CSS.</p>
</div>
```

That's it. No classes to purge, no stylesheet to import, no compiler to run.

---

## How It Works

ChaiWind scans every element in the DOM on page load, reads any class starting with `chai-`, parses it, and applies the corresponding CSS as an inline style.

```
chai-{property}-{value}
```

For arbitrary values, wrap them in square brackets:

```
chai-text-[#ff6600]
chai-fs-[48px]
chai-ff-[Georgia,serif]
```

---

## Class Reference

### Colors & Background

| Class                 | CSS                         |
| --------------------- | --------------------------- |
| `chai-text-[#f5a623]` | `color: #f5a623`            |
| `chai-bg-[#1c0f05]`   | `background-color: #1c0f05` |

### Typography

| Class                       | CSS                             |
| --------------------------- | ------------------------------- |
| `chai-fs-4`                 | `font-size: 20px` (value × 5)   |
| `chai-fs-[32px]`            | `font-size: 32px`               |
| `chai-fw-[700]`             | `font-weight: 700`              |
| `chai-ff-[Syne,sans-serif]` | `font-family: Syne, sans-serif` |
| `chai-align-center`         | `text-align: center`            |

### Spacing

| Class                                                 | CSS                          |
| ----------------------------------------------------- | ---------------------------- |
| `chai-p-4`                                            | `padding: 20px`              |
| `chai-px-6`                                           | `padding: 0 30px`            |
| `chai-py-4`                                           | `padding: 20px 0`            |
| `chai-pt-2` / `chai-pb-2` / `chai-pl-2` / `chai-pr-2` | individual sides             |
| `chai-m-4`                                            | `margin: 20px`               |
| `chai-mx-6` / `chai-my-4`                             | horizontal / vertical margin |

> Numeric values are multiplied by 5 to get pixels. Use `[brackets]` for exact values.

### Layout — Flex

| Class                  | CSS                              |
| ---------------------- | -------------------------------- |
| `chai-flex`            | `display: flex`                  |
| `chai-flex-row`        | `flex-direction: row`            |
| `chai-flex-col`        | `flex-direction: column`         |
| `chai-flex-wrap`       | `flex-wrap: wrap`                |
| `chai-justify-between` | `justify-content: space-between` |
| `chai-justify-center`  | `justify-content: center`        |
| `chai-items-center`    | `align-items: center`            |
| `chai-gap-4`           | `gap: 20px`                      |

### Layout — Grid

| Class                        | CSS                                     |
| ---------------------------- | --------------------------------------- |
| `chai-grid`                  | `display: grid`                         |
| `chai-grid-cols-3`           | `grid-template-columns: repeat(3, 1fr)` |
| `chai-grid-rows-2`           | `grid-template-rows: repeat(2, 1fr)`    |
| `chai-grid-cols-[200px_1fr]` | custom column template                  |

Columns clamped between 1–12, rows between 1–6.

### Sizing

| Class           | CSS           |
| --------------- | ------------- |
| `chai-w-[100%]` | `width: 100%` |
| `chai-h-[2px]`  | `height: 2px` |
| `chai-w-8`      | `width: 40px` |

### Borders

```
chai-border-{width}-{style}-{color}
```

| Class                        | CSS                               |
| ---------------------------- | --------------------------------- |
| `chai-border-1`              | `border: 1px solid currentColor`  |
| `chai-border-2-dashed`       | `border: 2px dashed currentColor` |
| `chai-border-2-solid-[#333]` | `border: 2px solid #333`          |
| `chai-border-1-solid-[red]`  | `border: 1px solid red`           |

Supported styles: `solid` `dashed` `dotted` `double` `groove` `ridge` `inset` `outset` `none` `hidden`

---

## Arbitrary Values

Any property that accepts a custom value can use `[bracket]` syntax. Use underscores for spaces inside brackets:

```html
<div class="chai-ff-[DM_Mono,monospace]">...</div>
<div class="chai-text-[rgba(255,100,0,0.8)]">...</div>
<div class="chai-m-[0_auto]">...</div>
```

---
