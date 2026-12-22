# Folio Design System

It's a design system for my portFOLIO, get it? From Figma + Design Tokens to Storybook to a Demo Web App.

Local Storybook library of **React Aria Components** themed with Folio design tokens from [FOLIO DS Figma](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS?node-id=14-63).

## Stack

- React 19 + Vite
- Storybook 11 (docs + a11y + Figma Designs addon)
- `react-aria-components` (accessible primitives)
- CSS custom properties (`--folio-*`) aligned for Figma Variables code syntax
- Figma Code Connect templates (`*.figma.ts`)

## Quick start

```bash
cd ~/workspace/folio-design-system
npm install
npm run storybook
```

Storybook: [http://localhost:6006](http://localhost:6006)

Each component has interactive Docs (controls + stories). Optional Vite playground: `npm run dev`

## Figma connection

| Item              | Value                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------- |
| File              | [FOLIO DS](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS?node-id=14-63) |
| File key          | `4B8z2kPPKpDzyjZ9tv5zfI`                                                               |
| Buttons docs      | `14:63`                                                                                |
| Button component  | `46:602`                                                                               |
| Foundations entry | `14:709`                                                                               |
| Code Connect      | `figma.config.json` + `src/components/**/*.figma.ts`                                   |

Stories embed the Figma file via `@storybook/addon-designs` (`parameters.design`).

### Sync variables

```bash
FIGMA_ACCESS_TOKEN=figd_... npm run tokens
```

Writes `src/tokens/figma-variables.json` from the Figma Variables API. Seeded theme lives in `src/tokens/tokens.css` until you map collections into CSS.

For agent-assisted token/component pulls, connect **Figma MCP** in Cursor (Settings → MCP), then ask to refresh from FOLIO DS.

### Publish Code Connect

1. Publish Folio components to a team library in Figma.
2. Point each `*.figma.ts` `url=` comment at the published component node.
3. `npx figma connect publish`

## Components (v1)

| Component | Base                                                                       |
| --------- | -------------------------------------------------------------------------- |
| Button    | RAC Button (primary / secondary / ghost / destructive, S–L, icon, loading) |
| TextField | TextField + Label + Input                                                  |
| Checkbox  | Checkbox                                                                   |
| Switch    | Switch                                                                     |
| Select    | Select + ListBox                                                           |
| Link      | Link                                                                       |
| Card      | Elevation-2 / 3 surfaces                                                   |

Foundations stories cover Color (incl. Info), Typography, Spacing, and Elevation (border-based, no shadows).

Import from the package entry:

```ts
import { Button, ThemeProvider } from "./src/index";
```

## Scripts

| Script                    | Purpose                   |
| ------------------------- | ------------------------- |
| `npm run storybook`       | Dev Storybook             |
| `npm run build-storybook` | Static Storybook build    |
| `npm run tokens`          | Pull Figma Variables JSON |
| `npm run code-connect`    | Publish Code Connect      |
| `npm run dev`             | Vite playground           |
