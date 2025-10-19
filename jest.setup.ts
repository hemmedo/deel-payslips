// Load your existing RN test shims & i18n/assets mocks
import './__mocks__/libs';
import './__mocks__/getAssetsContext';

// MMKV simple in-memory mock (so native module isn’t required)
// jest.setup.ts (only the MMKV part shown)
jest.mock('react-native-mmkv', () => {
  const store: Record<string, string> = {};

  class MMKV {
    getString(k: string) { return store[k]; }
    set(k: string, v: string) { store[k] = v; }
    addOnValueChangedListener() { return { remove() {} }; }

    // ✅ add these so tests can control state
    contains(k: string) { return Object.prototype.hasOwnProperty.call(store, k); }
    delete(k: string) { delete store[k]; }
    clearAll() { for (const k of Object.keys(store)) delete store[k]; }

    // Optional helpers if your code ever calls them:
    getBoolean(k: string) { const v = store[k]; return v === 'true' ? true : v === 'false' ? false : undefined; }
    getNumber(k: string) { const v = store[k]; const n = Number(v); return Number.isNaN(n) ? undefined : n; }
  }

  const useMMKVObject = <T,>(key: string) => {
    const json = store[key];
    const obj = json ? (JSON.parse(json) as T) : undefined;
    const set = (v: T) => { store[key] = JSON.stringify(v); };
    return [obj, set] as const;
  };

  return { MMKV, useMMKVObject };
});

jest.mock('react-native-fast-image', () => {
  const React = require('react');
  const { forwardRef } = React;
  const { Image } = require('react-native');

  const FastImage: ReturnType<typeof forwardRef> & {
    resizeMode: Record<string, string>;
    priority: Record<string, string>;
    cacheControl: Record<string, string>;
  } = forwardRef((props: Record<string, unknown>, ref: unknown) =>
    React.createElement(Image, { ...props, ref })
  ) as ReturnType<typeof forwardRef> & {
    resizeMode: Record<string, string>;
    priority: Record<string, string>;
    cacheControl: Record<string, string>;
  };

  // keep static props used by app code
  FastImage.resizeMode = {
    contain: 'contain',
    cover: 'cover',
    stretch: 'stretch',
    center: 'center',
  };
  FastImage.priority = { low: 'low', normal: 'normal', high: 'high' };
  FastImage.cacheControl = {
    immutable: 'immutable',
    web: 'web',
    cacheOnly: 'cacheOnly',
  };

  return FastImage;
});

// (Optional) keep React Query errors from spamming test output
// eslint-disable-next-line no-console
const originalError = console.error;
beforeAll(() => {
  // eslint-disable-next-line no-console
  jest.spyOn(console, 'error').mockImplementation((...args) => {
    const msg = args?.[0];
    if (typeof msg === 'string' && msg.includes('ReactQuery')) return;
    originalError(...args);
  });
});
afterAll(() => {
  // eslint-disable-next-line no-console
  const mockError = console.error as jest.MockedFunction<typeof console.error>;
  mockError.mockRestore?.();
});
