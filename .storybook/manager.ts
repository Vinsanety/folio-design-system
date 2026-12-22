import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  layoutCustomisations: {
    showPanel: (state, defaultValue) => {
      const storyId = state.storyId ?? '';
      return storyId === 'introduction--cover' || storyId.startsWith('tokens--')
        ? false
        : defaultValue;
    },
  },
  theme: create({
    base: 'light',
    brandTitle: 'Folio DS',
    brandUrl: 'https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS?node-id=14-63',
    colorPrimary: '#62172a',
    colorSecondary: '#62172a',
    appBg: '#f6f1ea',
    appContentBg: '#ffffff',
    appPreviewBg: '#f6f1ea',
    appBorderColor: '#d0c8bb',
    appBorderRadius: 0,
    textColor: '#1a1714',
    textMutedColor: '#6b6358',
    barBg: '#ffffff',
    barTextColor: '#5c554c',
    barSelectedColor: '#62172a',
    inputBg: '#ffffff',
    inputBorder: '#1a1714',
    inputTextColor: '#1a1714',
    inputBorderRadius: 0,
    fontBase: '"Inter", "Segoe UI", system-ui, sans-serif',
    fontCode: '"IBM Plex Mono", ui-monospace, monospace',
  }),
});
