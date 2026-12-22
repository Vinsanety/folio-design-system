import type { Meta, StoryObj } from '@storybook/react-vite';
import { FOLIO_FIGMA } from '../figma';
import tokenCss from './tokens.css?raw';
import styles from './Tokens.module.css';

type TokenRow = {
  name: string;
  light: string;
  dark: string;
  darkOverrides: boolean;
};

type TokenGroup = {
  id: string;
  title: string;
  description: string;
  tokens: TokenRow[];
};

const groups: Omit<TokenGroup, 'tokens'>[] = [
  {
    id: 'color',
    title: 'Color',
    description: 'Neutrals, the burgundy accent, status colors, and semantic aliases.',
  },
  {
    id: 'space',
    title: 'Spacing',
    description: 'The spacing scale used for padding, gaps, and layout rhythm.',
  },
  {
    id: 'radius',
    title: 'Radius',
    description: 'Corner radii. Controls default to sharp corners.',
  },
  {
    id: 'type',
    title: 'Typography',
    description: 'Font families, sizes, weights, line heights, and letter spacing.',
  },
  {
    id: 'control',
    title: 'Controls',
    description: 'Heights and horizontal padding for buttons and form controls.',
  },
  {
    id: 'elevation',
    title: 'Elevation',
    description: 'Depth through surface and border tokens, with shadows set to none.',
  },
  {
    id: 'motion',
    title: 'Motion and focus',
    description: 'Transition timing, easing, and the focus ring.',
  },
];

function groupFor(name: string) {
  if (name.startsWith('--folio-color-')) return 'color';
  if (name.startsWith('--folio-space-')) return 'space';
  if (name.startsWith('--folio-radius-')) return 'radius';
  if (/^--folio-(font|line-height|letter-spacing)-/.test(name)) return 'type';
  if (name.startsWith('--folio-control-')) return 'control';
  if (name.startsWith('--folio-elevation-') || name.startsWith('--folio-shadow-')) {
    return 'elevation';
  }
  return 'motion';
}

function readDeclarations(block: string) {
  const declarations = new Map<string, string>();
  const withoutComments = block.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const match of withoutComments.matchAll(/(--folio-[\w-]+)\s*:\s*([^;]+);/g)) {
    declarations.set(match[1], match[2].trim());
  }
  return declarations;
}

function readTokens(css: string): TokenGroup[] {
  const lightStart = css.indexOf(':root');
  const darkStart = css.indexOf("[data-folio-theme='dark']");
  const light = readDeclarations(css.slice(lightStart, darkStart));
  const dark = readDeclarations(css.slice(darkStart));

  return groups.map((group) => ({
    ...group,
    tokens: [...light.entries()]
      .filter(([name]) => groupFor(name) === group.id)
      .map(([name, value]) => ({
        name,
        light: value,
        dark: dark.get(name) ?? value,
        darkOverrides: dark.has(name),
      })),
  }));
}

const tokenGroups = readTokens(tokenCss);
const tokenCount = tokenGroups.reduce((total, group) => total + group.tokens.length, 0);

function isColor(value: string) {
  return /^#[0-9a-f]{3,8}$/i.test(value);
}

function Value({ value, color }: { value: string; color: boolean }) {
  return (
    <span className={styles.value}>
      {color && isColor(value) ? (
        <span className={styles.chip} style={{ background: value }} aria-hidden="true" />
      ) : null}
      <code>{value}</code>
    </span>
  );
}

function TokenGroupTable({
  group,
  showHeader = true,
}: {
  group: TokenGroup;
  showHeader?: boolean;
}) {
  return (
    <section id={group.id} className={styles.group}>
      {showHeader ? (
        <div className={styles.groupHeader}>
          <h2>{group.title}</h2>
          <p>{group.description}</p>
        </div>
      ) : null}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">Light</th>
              <th scope="col">Dark</th>
            </tr>
          </thead>
          <tbody>
            {group.tokens.map((token) => (
              <tr key={token.name}>
                <th scope="row">
                  <code>{token.name}</code>
                </th>
                <td>
                  <Value value={token.light} color={group.id === 'color'} />
                </td>
                <td>
                  <Value value={token.dark} color={group.id === 'color'} />
                  {token.darkOverrides ? null : (
                    <span className={styles.inherited}>same as light</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function TokenReference({ groupId }: { groupId?: string }) {
  const selected = groupId
    ? tokenGroups.filter((group) => group.id === groupId)
    : tokenGroups;
  const single = selected.length === 1 && groupId ? selected[0] : undefined;
  const shownCount = selected.reduce((total, group) => total + group.tokens.length, 0);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>{single ? 'Tokens' : 'Reference'}</p>
        <h1 className={styles.title}>{single ? single.title : 'Tokens'}</h1>
        <p className={styles.lede}>
          {single
            ? `${single.description} ${shownCount} ${shownCount === 1 ? 'token' : 'tokens'} from `
            : `All ${tokenCount} Folio custom properties from `}
          <code>src/tokens/tokens.css</code>
          {single
            ? ', with the value each token resolves to in the light and dark themes.'
            : '. Foundations show these values as visual specimens. This page lists each token name with the value it resolves to in the light and dark themes.'}
        </p>
      </header>

      {selected.map((group) => (
        <TokenGroupTable key={group.id} group={group} showHeader={!single} />
      ))}

      {single ? null : (
        <section className={styles.usage}>
          <h2>Using a token</h2>
          <pre>
            <code>{`.button {
  background: var(--folio-color-accent);
  color: var(--folio-color-fg-inverse);
  min-height: var(--folio-control-height-md);
}`}</code>
          </pre>
        </section>
      )}
    </div>
  );
}

const meta = {
  title: 'Tokens',
  parameters: {
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.nodeUrl(FOLIO_FIGMA.foundationsNodeId),
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Overview: Story = {
  render: () => <TokenReference />,
};

export const Color: Story = {
  render: () => <TokenReference groupId="color" />,
};

export const Spacing: Story = {
  render: () => <TokenReference groupId="space" />,
};

export const Radius: Story = {
  render: () => <TokenReference groupId="radius" />,
};

export const Typography: Story = {
  render: () => <TokenReference groupId="type" />,
};

export const Controls: Story = {
  render: () => <TokenReference groupId="control" />,
};

export const Elevation: Story = {
  render: () => <TokenReference groupId="elevation" />,
};

export const MotionAndFocus: Story = {
  name: 'Motion and focus',
  render: () => <TokenReference groupId="motion" />,
};
