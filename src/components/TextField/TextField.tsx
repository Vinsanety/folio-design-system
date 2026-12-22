import {
  TextField as AriaTextField,
  Label,
  Input,
  Text,
  FieldError,
  type TextFieldProps as AriaTextFieldProps,
} from 'react-aria-components';
import clsx from 'clsx';
import styles from './TextField.module.css';

export type TextFieldProps = AriaTextFieldProps & {
  label?: string;
  description?: string;
  errorMessage?: string;
  placeholder?: string;
};

export function TextField({
  label,
  description,
  errorMessage,
  placeholder,
  className,
  ...props
}: TextFieldProps) {
  return (
    <AriaTextField {...props} className={clsx(styles.field, className)}>
      {label ? <Label className={styles.label}>{label}</Label> : null}
      <Input className={styles.input} placeholder={placeholder} />
      {description ? (
        <Text slot="description" className={styles.description}>
          {description}
        </Text>
      ) : null}
      <FieldError className={styles.error}>{errorMessage}</FieldError>
    </AriaTextField>
  );
}
