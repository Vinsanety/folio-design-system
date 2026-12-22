import {
  Switch as AriaSwitch,
  type SwitchProps as AriaSwitchProps,
} from 'react-aria-components';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import styles from './Switch.module.css';

export type SwitchProps = Omit<AriaSwitchProps, 'children'> & {
  children?: ReactNode;
};

export function Switch({ children, className, ...props }: SwitchProps) {
  return (
    <AriaSwitch {...props} className={clsx(styles.switch, className)}>
      <div className={styles.track}>
        <div className={styles.thumb} />
      </div>
      {children ? <span className={styles.label}>{children}</span> : null}
    </AriaSwitch>
  );
}
