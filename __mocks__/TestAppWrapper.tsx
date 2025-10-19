import { type PropsWithChildren } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MMKV } from 'react-native-mmkv';

import { PayslipProvider } from '@/context/PayslipContext';
import { ThemeProvider } from '@/theme';

const storage = new MMKV();

function TestAppWrapper({ children }: PropsWithChildren) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider storage={storage}>
        <PayslipProvider storage={storage}>{children}</PayslipProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

export default TestAppWrapper;
