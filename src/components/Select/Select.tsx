import {
  Select as AriaSelect,
  Label,
  Button,
  SelectValue,
  Popover,
  ListBox,
  ListBoxItem,
  type SelectProps as AriaSelectProps,
  type Key,
} from 'react-aria-components';
import clsx from 'clsx';
import styles from './Select.module.css';

export type SelectOption = {
  id: Key;
  label: string;
};

export type SelectProps<T extends SelectOption = SelectOption> = Omit<
  AriaSelectProps<T>,
  'children'
> & {
  label?: string;
  placeholder?: string;
  items: T[];
};

function ChevronIcon() {
  return (
    <svg className={styles.chevron} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 6.5 8 10.5 12 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Select<T extends SelectOption>({
  label,
  placeholder = 'Select…',
  items,
  className,
  ...props
}: SelectProps<T>) {
  return (
    <AriaSelect
      {...props}
      placeholder={placeholder}
      className={clsx(styles.field, className)}
    >
      {label ? <Label className={styles.label}>{label}</Label> : null}
      <Button className={styles.button}>
        <SelectValue className={styles.value} />
        <ChevronIcon />
      </Button>
      <Popover className={styles.popover}>
        <ListBox className={styles.listbox} items={items}>
          {(item) => (
            <ListBoxItem
              id={item.id}
              className={styles.item}
              textValue={item.label}
            >
              {item.label}
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}
