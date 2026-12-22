import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { FolioTheme } from '../tokens/tokens';

type ThemeContextValue = {
  theme: FolioTheme;
  setTheme: (theme: FolioTheme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export type ThemeProviderProps = {
  children: ReactNode;
  defaultTheme?: FolioTheme;
};

export function ThemeProvider({
  children,
  defaultTheme = 'light',
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<FolioTheme>(defaultTheme);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      <div data-folio-theme={theme} className="folio-root">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useFolioTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useFolioTheme must be used within ThemeProvider');
  }
  return ctx;
}
