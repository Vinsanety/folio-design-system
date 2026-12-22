/** Typed CSS custom property names for Folio tokens. */

export const folioTokens = {
  color: {
    bg: 'var(--folio-color-bg)',
    surface: 'var(--folio-color-surface)',
    surfaceSubtle: 'var(--folio-color-surface-subtle)',
    fg: 'var(--folio-color-fg)',
    fgSecondary: 'var(--folio-color-fg-secondary)',
    fgMuted: 'var(--folio-color-fg-muted)',
    border: 'var(--folio-color-border)',
    borderStrong: 'var(--folio-color-border-strong)',
    borderControl: 'var(--folio-color-border-control)',
    accent: 'var(--folio-color-accent)',
    accentHover: 'var(--folio-color-accent-hover)',
    accentTint: 'var(--folio-color-accent-tint)',
    danger: 'var(--folio-color-danger)',
    success: 'var(--folio-color-success)',
    warning: 'var(--folio-color-warning)',
    info: 'var(--folio-color-info)',
  },
  elevation: {
    1: {
      bg: 'var(--folio-elevation-1-bg)',
      border: 'var(--folio-elevation-1-border)',
      borderWidth: 'var(--folio-elevation-1-border-width)',
    },
    2: {
      bg: 'var(--folio-elevation-2-bg)',
      border: 'var(--folio-elevation-2-border)',
      borderWidth: 'var(--folio-elevation-2-border-width)',
    },
    3: {
      bg: 'var(--folio-elevation-3-bg)',
      border: 'var(--folio-elevation-3-border)',
      borderWidth: 'var(--folio-elevation-3-border-width)',
    },
  },
  space: {
    1: 'var(--folio-space-1)',
    2: 'var(--folio-space-2)',
    3: 'var(--folio-space-3)',
    4: 'var(--folio-space-4)',
    6: 'var(--folio-space-6)',
    8: 'var(--folio-space-8)',
    12: 'var(--folio-space-12)',
    16: 'var(--folio-space-16)',
    24: 'var(--folio-space-24)',
  },
  radius: {
    none: 'var(--folio-radius-none)',
    control: 'var(--folio-radius-control)',
    sm: 'var(--folio-radius-sm)',
    md: 'var(--folio-radius-md)',
    lg: 'var(--folio-radius-lg)',
  },
  font: {
    sans: 'var(--folio-font-sans)',
    mono: 'var(--folio-font-mono)',
  },
} as const;

export type FolioTheme = 'light' | 'dark';
