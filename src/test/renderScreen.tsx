
import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import type { ParamListBase } from '@react-navigation/native';
import TestAppWrapper from '@/../__mocks__/TestAppWrapper';

type Options = {
  routeName?: string;
  routeParams?: Record<string, object | undefined>;
};

type TestParamList = ParamListBase & Record<string, object | undefined>;

export function renderScreen(
  ScreenComp: React.ComponentType<Record<string, unknown>>,
  { routeName = 'screen', routeParams }: Options = {},
) {
  const Stack = createStackNavigator<TestParamList>();

  return render(
    <TestAppWrapper>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name={routeName}
            component={ScreenComp}
            initialParams={routeParams}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </TestAppWrapper>
  );
}
