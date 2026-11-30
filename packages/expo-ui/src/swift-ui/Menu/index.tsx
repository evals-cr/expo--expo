import { Slot } from '../SlotView';
import { requireExpoUIView, withModifierProps } from '../utils';
import type { MenuProps } from './types';

export type { MenuProps } from './types';

type NativeMenuProps = Omit<MenuProps, 'label' | 'onPrimaryAction'> & {
  label?: string;
  hasPrimaryAction?: boolean;
  onPrimaryAction?: () => void;
};

const MenuNativeView = requireExpoUIView<NativeMenuProps>('MenuView');

/**
 * Displays a dropdown menu when tapped.
 */
export function Menu(props: MenuProps) {
  const { label, children, systemImage, onPrimaryAction, ...rest } = props;

  const isStringLabel = typeof label === 'string';

  return (
    <MenuNativeView
      label={isStringLabel ? label : undefined}
      systemImage={systemImage}
      hasPrimaryAction={onPrimaryAction != null}
      onPrimaryAction={onPrimaryAction}
      {...withModifierProps(rest)}>
      {!isStringLabel && <Slot name="label">{label}</Slot>}
      {children}
    </MenuNativeView>
  );
}
