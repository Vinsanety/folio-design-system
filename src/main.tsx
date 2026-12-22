import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { ThemeProvider } from './theme/ThemeProvider';
import { Button } from './components/Button/Button';
import { TextField } from './components/TextField/TextField';
import { Checkbox } from './components/Checkbox/Checkbox';
import { Switch } from './components/Switch/Switch';
import { Link } from './components/Link/Link';
import { FOLIO_FIGMA } from './figma';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <main
        style={{
          maxWidth: '40rem',
          margin: '0 auto',
          padding: '3rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              fontSize: '0.875rem',
              color: 'var(--folio-color-fg-muted)',
            }}
          >
            Folio Design System
          </p>
          <h1 style={{ margin: '0.35rem 0 0', fontSize: '2rem', letterSpacing: '-0.02em' }}>
            Local playground
          </h1>
          <p style={{ margin: '0.75rem 0 0', color: 'var(--folio-color-fg-muted)' }}>
            Run <code>npm run storybook</code> for the component library. Design source:{' '}
            <Link href={FOLIO_FIGMA.fileUrl} target="_blank">
              FOLIO DS in Figma
            </Link>
            .
          </p>
        </div>
        <TextField label="Project name" placeholder="Acme Studio" />
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Delete</Button>
        </div>
        <Checkbox defaultSelected>Include Code Connect</Checkbox>
        <Switch>Preview dark tokens</Switch>
      </main>
    </ThemeProvider>
  </StrictMode>,
);
