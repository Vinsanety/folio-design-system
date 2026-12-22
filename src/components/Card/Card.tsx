import clsx from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.css';

export type CardVariant = 'basic' | 'image' | 'actions' | 'editorial';

export type CardProps = HTMLAttributes<HTMLElement> & {
  variant?: CardVariant;
  eyebrow?: string;
  title: string;
  description?: string;
  mediaSrc?: string;
  mediaAlt?: string;
  actions?: ReactNode;
  emphasized?: boolean;
};

export function Card({
  variant = 'basic',
  eyebrow,
  title,
  description,
  mediaSrc,
  mediaAlt = '',
  actions,
  emphasized = false,
  className,
  ...props
}: CardProps) {
  const showMedia = Boolean(mediaSrc) && (variant === 'image' || variant === 'editorial');

  return (
    <article
      {...props}
      className={clsx(
        styles.card,
        variant === 'editorial' && styles.editorial,
        emphasized && styles.emphasized,
        className,
      )}
    >
      {showMedia ? (
        <img className={styles.media} src={mediaSrc} alt={mediaAlt} />
      ) : null}
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h3 className={styles.title}>{title}</h3>
      {description ? <p className={styles.description}>{description}</p> : null}
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </article>
  );
}
