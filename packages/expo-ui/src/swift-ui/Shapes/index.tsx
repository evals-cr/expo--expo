import { requireNativeView } from 'expo';

import { type CommonViewModifierProps } from '../types';
import { withModifierProps } from '../utils';

export interface RectangleProps extends CommonViewModifierProps {}

const RectangleNativeView: React.ComponentType<RectangleProps> = requireNativeView(
  'ExpoUI',
  'RectangleView'
);

export function Rectangle(props: RectangleProps) {
  return <RectangleNativeView {...withModifierProps(props)} />;
}

export interface RoundedRectangleProps extends CommonViewModifierProps {
  cornerRadius?: number;
}

const RoundedRectangleNativeView: React.ComponentType<RoundedRectangleProps> = requireNativeView(
  'ExpoUI',
  'RoundedRectangleView'
);

export function RoundedRectangle(props: RoundedRectangleProps) {
  return <RoundedRectangleNativeView {...withModifierProps(props)} />;
}

export interface EllipseProps extends CommonViewModifierProps {}

const EllipseNativeView: React.ComponentType<EllipseProps> = requireNativeView(
  'ExpoUI',
  'EllipseView'
);

export function Ellipse(props: EllipseProps) {
  return <EllipseNativeView {...withModifierProps(props)} />;
}

export interface UnevenRoundedRectangleProps extends CommonViewModifierProps {
  topLeadingRadius?: number;
  topTrailingRadius?: number;
  bottomLeadingRadius?: number;
  bottomTrailingRadius?: number;
}

const UnevenRoundedRectangleNativeView: React.ComponentType<UnevenRoundedRectangleProps> =
  requireNativeView('ExpoUI', 'UnevenRoundedRectangleView');

export function UnevenRoundedRectangle(props: UnevenRoundedRectangleProps) {
  return <UnevenRoundedRectangleNativeView {...withModifierProps(props)} />;
}

export interface CapsuleProps extends CommonViewModifierProps {
  cornerStyle?: 'continuous' | 'circular';
}

const CapsuleNativeView: React.ComponentType<CapsuleProps> = requireNativeView(
  'ExpoUI',
  'CapsuleView'
);

export function Capsule(props: CapsuleProps) {
  return <CapsuleNativeView {...withModifierProps(props)} />;
}

export interface CircleProps extends CommonViewModifierProps {}

const CircleNativeView: React.ComponentType<CircleProps> = requireNativeView(
  'ExpoUI',
  'CircleView'
);

export function Circle(props: CircleProps) {
  return <CircleNativeView {...withModifierProps(props)} />;
}

export * from './ConcentricRectangle';
