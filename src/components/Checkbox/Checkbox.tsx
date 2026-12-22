import {
  Checkbox as AriaCheckbox,
  type CheckboxProps as AriaCheckboxProps,
} from 'react-aria-components';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import styles from './Checkbox.module.css';

export type CheckboxProps = Omit<AriaCheckboxProps, 'children'> & {
  children?: ReactNode;
};

function CheckIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 12 12" aria-hidden="true">
      <path
        d="M2.5 6.2 4.8 8.5 9.5 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IndeterminateIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 12 12" aria-hidden="true">
      <path
        d="M2.5 6h7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Checkbox({ children, className, ...props }: CheckboxProps) {
  return (
    <AriaCheckbox {...props} className={clsx(styles.checkbox, className)}>
      {({ isIndeterminate, isSelected }) => (
        <>
          <div className={styles.box}>
            {isIndeterminate ? (
              <IndeterminateIcon />
            ) : isSelected ? (
              <CheckIcon />
            ) : null}
          </div>
          {children ? <span className={styles.label}>{children}</span> : null}
        </>
      )}
    </AriaCheckbox>
  );
}
