import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps,
} from 'react-aria-components';
import clsx from 'clsx';
import styles from './Link.module.css';

export type LinkProps = AriaLinkProps;

export function Link({ className, ...props }: LinkProps) {
  return <AriaLink {...props} className={clsx(styles.link, className)} />;
}
