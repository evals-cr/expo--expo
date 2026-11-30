import { requireOptionalNative } from 'expo';
import type { ComponentType } from 'react';

import { createViewModifierEventListener, type GlobalEvent } from './modifiers/utils';
import type { CommonViewModifierProps } from './types';

// Only iOS has native views in `expo.packages`. Android also loads `@expo/ui/swift-ui`,
// where `requireNative` would throw.
let hasLoadedPackage = false;
let expoUIPackage: Record<string, any> | null = null;

/**
 * Looks up a native SwiftUI view exported by the `@expo/ui` package.
 */
export function requireExpoUIView<Props>(name: string): ComponentType<Props> {
  if (!hasLoadedPackage) {
    expoUIPackage = requireOptionalNative('@expo/ui') ?? null;
    hasLoadedPackage = true;
  }
  return expoUIPackage?.[name];
}

/**
 * Attaches the `onGlobalEvent` handler for any `modifiers` on `props`.
 * Returns `props` untouched when no `modifiers` are passed.
 */
export function withModifierProps<T extends CommonViewModifierProps>(
  props: T
): T & Partial<GlobalEvent> {
  if (!props.modifiers) {
    return props;
  }
  return {
    ...props,
    ...createViewModifierEventListener(props.modifiers),
  };
}
