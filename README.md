<div align="center">

<img src="./docs/folio-banner.svg" alt="Folio Design System: warm paper, dark ink, and a restrained burgundy accent" width="100%" />

# Folio Design System

**It's a design system for my portFOLIO, get it?**

From Figma and design tokens to Storybook, and next to a demo web app.

[![Storybook](https://img.shields.io/badge/Storybook-Live-62172A?style=flat-square)](https://folio-design-system.vercel.app)
[![Figma](https://img.shields.io/badge/Figma-FOLIO_DS-1A1714?style=flat-square)](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS)
[![React](https://img.shields.io/badge/React-19-F6F1EA?style=flat-square&labelColor=5C554C)](https://react.dev)
[![React Aria](https://img.shields.io/badge/React_Aria-Components-F6F1EA?style=flat-square&labelColor=5C554C)](https://react-spectrum.adobe.com/react-aria/)

[**View Storybook**](https://folio-design-system.vercel.app) · [**Open the Figma file**](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS) · **App demo: coming soon**

</div>

## About

Folio is the design system behind my portfolio. It starts in [FOLIO DS on Figma](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS), becomes a set of CSS design tokens, and turns into accessible React components documented in Storybook.

The visual point of view is warm paper, dark ink, and a restrained burgundy accent. Corners stay sharp, and depth comes from surface contrast and borders.

```text
Figma  →  Design tokens  →  React components  →  Storybook  →  Demo app
```

## What's inside

| Area | Contents |
| --- | --- |
| **Introduction** | Cover page with links to Figma and the rest of the system |
| **Foundations** | Visual specimens for color, typography, spacing, and elevation |
| **Tokens** | Reference for every `--folio-*` custom property, with light and dark values |
| **Components** | Button, TextField, Select, Checkbox, Switch, Link, and Card |

### Components

| Component | Built on | Highlights |
| --- | --- | --- |
| Button | React Aria Button | Primary, secondary, ghost, and destructive; sizes S, M, and L; icon and loading states |
| TextField | React Aria TextField | Label, input, description, and validation |
| Select | React Aria Select + ListBox | Placeholder, options, and disabled state |
| Checkbox | React Aria Checkbox | Selected, indeterminate, and disabled states |
| Switch | React Aria Switch | Selected and disabled states |
| Link | React Aria Link | Inline link with focus and disabled states |
| Card | Semantic article | Basic, image, actions, and editorial layouts; raised and emphasized elevation |

## Using the components

```tsx
import { Button, Card, ThemeProvider } from './src';

export function Example() {
  return (
    <ThemeProvider>
      <Card
        eyebrow="Portfolio"
        title="Selected work"
        description="Projects built with the Folio design system."
        actions={<Button>View work</Button>}
      />
    </ThemeProvider>
  );
}
```

Components read their styles from the tokens in `src/tokens/tokens.css`:

```css
.button {
  background: var(--folio-color-accent);
  color: var(--folio-color-fg-inverse);
  border-radius: var(--folio-radius-control);
}
```

`ThemeProvider` switches between the light and dark token sets with `data-folio-theme`.

## Run locally

```bash
git clone https://github.com/Vinsanety/folio-design-system.git
cd folio-design-system
npm install
npm run storybook
```

Storybook opens at [http://localhost:6006](http://localhost:6006).

| Script | Purpose |
| --- | --- |
| `npm run storybook` | Start Storybook in development |
| `npm run build-storybook` | Build the static Storybook site into `storybook-static` |
| `npm run dev` | Start the Vite playground |
| `npm run tokens` | Pull Figma variables into `src/tokens/figma-variables.json` |
| `npm run code-connect` | Publish Figma Code Connect mappings |
| `npm run lint` | Run the linter |

## Stack

- **React 19** and **TypeScript**
- **React Aria Components** for accessible behavior
- **Storybook 11** with Docs, accessibility checks, and the Figma Designs addon
- **Vite** for development and builds
- **CSS custom properties** named `--folio-*`, aligned with Figma variables
- **Figma Code Connect** templates in `src/components/**/*.figma.ts`

## Figma

| Item | Link |
| --- | --- |
| FOLIO DS | [Figma file](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS) |
| Buttons | [Documentation frame](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS?node-id=14-63) |
| Button component | [Component set](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS?node-id=46-602) |
| Foundations | [Foundations](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS?node-id=14-709) |

To refresh the exported Figma variables, provide a Figma access token through the environment:

```bash
FIGMA_ACCESS_TOKEN=your_token npm run tokens
```

## Project structure

```text
src/
  components/     Button, Card, Checkbox, Link, Select, Switch, TextField
  foundations/    Color, typography, spacing, and elevation stories
  introduction/   Storybook cover page
  theme/          ThemeProvider for light and dark themes
  tokens/         Design tokens and the token reference
.storybook/       Storybook configuration and Folio theme
docs/             Design inventory and README artwork
```
