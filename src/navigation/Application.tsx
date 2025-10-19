import type { RootStackParamList } from '@/navigation/types';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Toast } from '@/components/molecules';
import { Paths } from '@/navigation/paths';
import { PayslipDetailsScreen, PayslipListScreen } from '@/screens';
import { useTheme } from '@/theme';

const Stack = createStackNavigator<RootStackParamList>();

function ApplicationNavigator() {
  const { colors, fonts, navigationTheme, variant } = useTheme();

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator
          key={variant}
          screenOptions={{
            headerBackTitleVisible: false,
            headerShown: true,
            headerTintColor: colors.gray400,
            headerTitleStyle: fonts.gray400,
          }}
        >
          <Stack.Screen
            component={PayslipListScreen}
            name={Paths.PayslipList}
            options={{
              title: 'Payslips',
            }}
          />
          <Stack.Screen
            component={PayslipDetailsScreen}
            name={Paths.PayslipDetails}
            options={{
              title: 'Payslip Details',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </SafeAreaProvider>
  );
}

export default ApplicationNavigator;
