# FOLIO DS inventory (view-only read)

Source: [FOLIO DS](https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS?node-id=0-1)  
Last synced into Storybook: 2026-12-15 (today's Figma upgrades)

## Point of view

> Warm paper, dark ink, and a restrained burgundy accent.

Elevation rule: **surface contrast and borders, not shadows.**

## Foundations captured

| Topic | Notes | node-id |
|-------|--------|---------|
| Color | Neutrals, burgundy, status + **Info** (#2C5C7A / #8DC4E8) | `6:206` |
| Typography | Inter scale Display→Body S | `6:211` |
| Spacing | 4–96; sharp corners default (0 / 2 / 4 / 8) | `6:216` |
| Elevation | L1 canvas+1px, L2 surface+1px, L3 surface+2px strong; control border token | `6:221` |

## Components documented in Figma

| Component | Key props / notes | node-id |
|-----------|-------------------|---------|
| Buttons | `variant` primary\|secondary\|ghost\|destructive; `size` S\|M\|L; `state` default\|hover\|focus\|active\|disabled\|loading; `icon`; `disabled`. Sharp corners; primary burgundy; leading icon optional. | `14:63` (docs), `46:602` (component) |
| Form Controls | `type`, `state`, `label`, `helper`, `error` | |
| Navigation | `pattern` (top-bar \| sidebar \| breadcrumbs \| tabs \| pagination), `items`, `state`, `ariaCurrent` | `14:709` |
| Cards | `variant` (basic \| image \| actions \| editorial), `state`, `title`, `description`, `actions`, `media` | |
| Feedback | In index | |

## Patterns

Placeholder section: "No entries yet."

## Storybook mapping

- Tokens: `src/tokens/tokens.css`
- Elevation story: `Foundations/Elevation`
- Button: `Components/Button` (autodocs; variants from frame `14:63`)
- Card: `Components/Card` (elevation-2 / emphasized → elevation-3)
- Controls use `--folio-color-border-control` and `--folio-radius-control` (0)
- Shadows cleared (`--folio-shadow-*` → none)
