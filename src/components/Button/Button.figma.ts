// url=https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS?node-id=14-63
// source=src/components/Button/Button.tsx
// component=Button
//
// FOLIO DS Buttons · Light (14:63). Component set: Folio / Button (46:602).
import figma from 'figma';

const instance = figma.selectedInstance;
const label = instance.getString('Label');
const variant = instance.getEnum('Variant', {
  Primary: 'primary',
  Secondary: 'secondary',
  Ghost: 'ghost',
  Destructive: 'destructive',
});
const size = instance.getEnum('Size', {
  S: 'sm',
  M: 'md',
  L: 'lg',
  Small: 'sm',
  Medium: 'md',
  Large: 'lg',
});
const disabled = instance.getBoolean('Disabled');

export default {
  example: figma.code`<Button variant="${variant}" size="${size}" isDisabled={${disabled}}>${label}</Button>`,
  imports: ["import { Button } from '@folio/design-system'"],
  id: 'folio-button',
  metadata: {
    nestable: true,
  },
};
