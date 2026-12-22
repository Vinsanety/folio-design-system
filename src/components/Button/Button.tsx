import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
} from 'react-aria-components';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';

/** Folio sizes S / M / L from FOLIO DS Buttons docs. */
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = AriaButtonProps & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Optional leading icon. Keep visible label text. */
  icon?: ReactNode;
};

/**
 * Folio Button: React Aria Button themed to FOLIO DS.
 * @see https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS?node-id=14-63
 */
export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <AriaButton
      {...props}
      className={clsx(styles.button, styles[variant], styles[size], className)}
    >
      {({ isPending }) => (
        <>
          {isPending ? (
            <span className={styles.spinner} aria-hidden="true" />
          ) : (
            icon
          )}
          <span className={styles.label}>{children}</span>
        </>
      )}
    </AriaButton>
  );
}
