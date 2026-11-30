import { type CommonViewModifierProps } from '../types';
import { requireExpoUIView, withModifierProps } from '../utils';

export interface GroupProps extends CommonViewModifierProps {
  children: React.ReactNode;
}

const GroupNativeView = requireExpoUIView<GroupProps>('GroupView');

export function Group(props: GroupProps) {
  return <GroupNativeView {...withModifierProps(props)} />;
}
