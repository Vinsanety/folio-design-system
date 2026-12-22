import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { ThemeProvider } from '../src/theme/ThemeProvider';
import '../src/index.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
    backgrounds: {
      options: {
        light: { name: 'Paper', value: '#f6f1ea' },
        dark: { name: 'Ink', value: '#14110f' },
      },
    },
    docs: {
      toc: true,
    },
  },
  initialGlobals: {
    backgrounds: { value: 'light' },
  },
  decorators: [
    (Story) => (
      <ThemeProvider>
        <div
          style={{
            fontFamily: 'var(--folio-font-sans)',
            color: 'var(--folio-color-fg)',
          }}
        >
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
});
