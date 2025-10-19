
import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Button, Text, View } from 'react-native';
import { MMKV } from 'react-native-mmkv';

import { ThemeProvider, useTheme } from '@/theme';

function TestChildComponent() {
  const { changeTheme, variant } = useTheme();
  return (
    <View>
      <Text testID="theme-variant">{variant}</Text>
      <Button
        onPress={() => changeTheme('dark')}
        testID="change-btn"
        title="button"
      />
    </View>
  );
}

describe('ThemeProvider', () => {
  let storage: MMKV;

  beforeEach(() => {
    storage = new MMKV();

    storage.clearAll();
    storage.delete('theme');
  });

  it('initializes with the default theme when no theme is defined in storage', async () => {
    const { getByTestId } = render(
      <ThemeProvider storage={storage}>
        <TestChildComponent />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(getByTestId('theme-variant').props.children).toBe('default');
    });
  });

  it('loads the theme from storage if defined', async () => {
    storage.set('theme', 'dark'); 

    const { getByTestId } = render(
      <ThemeProvider storage={storage}>
        <TestChildComponent />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(getByTestId('theme-variant').props.children).toBe('dark');
    });
  });

  it('changes the theme when calling changeTheme', async () => {
    const { getByTestId } = render(
      <ThemeProvider storage={storage}>
        <TestChildComponent />
      </ThemeProvider>,
    );

    
    await waitFor(() => {
      expect(getByTestId('theme-variant').props.children).toBe('default');
    });

    
    fireEvent.press(getByTestId('change-btn'));

    await waitFor(() => {
      expect(getByTestId('theme-variant').props.children).toBe('dark');
    });
  });
});
