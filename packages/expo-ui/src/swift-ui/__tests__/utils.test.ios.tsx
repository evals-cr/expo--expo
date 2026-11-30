import { render } from '@testing-library/react-native';

import { findNativeViewProps } from '../../__mocks__/expo';
import { ContextMenu } from '../ContextMenu';
import { Divider } from '../Divider';
import { ListForEach } from '../List/ListForEach';
import { Menu } from '../Menu';
import { Slider } from '../Slider';
import { Tab } from '../TabView/Tab';
import { onTapGesture } from '../modifiers';
import { withModifierProps } from '../utils';

jest.mock('expo', () => jest.requireActual('../../__mocks__/expo'));

describe('requireExpoUIView', () => {
  it('resolves the @expo/ui package once across multiple lookups', () => {
    jest.isolateModules(() => {
      const mockExpo = require('expo');
      mockExpo.requireOptionalNative.mockClear();
      const { requireExpoUIView } = require('../utils');

      const first = requireExpoUIView('FormView');
      const second = requireExpoUIView('GroupView');

      expect(first).toBeDefined();
      expect(second).toBeDefined();
      expect(mockExpo.requireOptionalNative).toHaveBeenCalledTimes(1);
      expect(mockExpo.requireOptionalNative).toHaveBeenCalledWith('@expo/ui');
    });
  });

  it('returns undefined without re-querying when @expo/ui is unavailable', () => {
    jest.isolateModules(() => {
      const mockExpo = require('expo');
      mockExpo.requireOptionalNative.mockReturnValueOnce(null);
      mockExpo.requireOptionalNative.mockClear();
      const { requireExpoUIView } = require('../utils');

      expect(requireExpoUIView('FormView')).toBeUndefined();
      expect(requireExpoUIView('GroupView')).toBeUndefined();
      expect(mockExpo.requireOptionalNative).toHaveBeenCalledTimes(1);
    });
  });
});

describe('withModifierProps', () => {
  it('returns props unchanged when modifiers are omitted', () => {
    const props = { testID: 'example' };
    expect(withModifierProps(props)).toBe(props);
  });

  it('attaches onGlobalEvent when modifiers are provided', () => {
    const onTap = jest.fn();
    const result = withModifierProps({
      testID: 'example',
      modifiers: [onTapGesture(onTap)],
    });

    expect(result.testID).toBe('example');
    expect(result.onGlobalEvent).toBeInstanceOf(Function);
    result.onGlobalEvent?.({ nativeEvent: { onTapGesture: {} } });
    expect(onTap).toHaveBeenCalledTimes(1);
  });
});

describe('modifier event listener forwarding', () => {
  it.each([
    [
      'MenuView',
      (onTap: () => void) => (
        <Menu label="Actions" modifiers={[onTapGesture(onTap)]}>
          {null}
        </Menu>
      ),
    ],
    [
      'ContextMenu',
      (onTap: () => void) => <ContextMenu modifiers={[onTapGesture(onTap)]}>{null}</ContextMenu>,
    ],
    ['SliderView', (onTap: () => void) => <Slider value={0.5} modifiers={[onTapGesture(onTap)]} />],
    ['DividerView', (onTap: () => void) => <Divider modifiers={[onTapGesture(onTap)]} />],
    [
      'Tab',
      (onTap: () => void) => (
        <Tab value="home" modifiers={[onTapGesture(onTap)]}>
          {null}
        </Tab>
      ),
    ],
    [
      'ListForEachView',
      (onTap: () => void) => (
        <ListForEach
          data={['a']}
          keyExtractor={(item) => item}
          recycling={false}
          modifiers={[onTapGesture(onTap)]}>
          {() => <Divider />}
        </ListForEach>
      ),
    ],
  ])('forwards modifier events for %s', async (nativeViewName, renderElement) => {
    const onTap = jest.fn();
    await render(renderElement(onTap));

    const nativeProps = findNativeViewProps(nativeViewName);
    expect(nativeProps?.onGlobalEvent).toBeInstanceOf(Function);
    nativeProps.onGlobalEvent({ nativeEvent: { onTapGesture: {} } });
    expect(onTap).toHaveBeenCalledTimes(1);
  });
});
