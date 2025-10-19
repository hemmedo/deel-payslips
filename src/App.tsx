import 'react-native-gesture-handler';

import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MMKV } from 'react-native-mmkv';

import { PayslipProvider } from '@/context/PayslipContext';
import ApplicationNavigator from '@/navigation/Application';
import { ThemeProvider } from '@/theme';

const storage = new MMKV();

function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider storage={storage}>
        <PayslipProvider storage={storage}>
          <ApplicationNavigator />
        </PayslipProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}

export default App;
