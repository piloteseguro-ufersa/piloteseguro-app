import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';

import { useFirstTimeScreen } from '@/core/hooks/use-first-time-screen';
import { Login } from '@/screens';
import { SignUp } from '@/screens';
import { ForgotPassword } from '@/screens';
import { ResetPassword } from '@/screens';
import { CheckCode } from '@/screens';
import { CheckEmail } from '@/screens/checkemail';

import type { AllStackParamList } from './types';

const Stack = createNativeStackNavigator<AllStackParamList>();

export const AuthNavigator = () => {
  const [firstTimeScreen] = useFirstTimeScreen();

  return (
    //@ts-ignore
    <Stack.Navigator initialRouteName={`${firstTimeScreen}`}>
      <Stack.Screen
        name="Login"
        component={Login}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SignUp"
        component={SignUp}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CheckEmail"
        component={CheckEmail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPassword}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ResetPassword"
        component={ResetPassword}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CheckCode"
        component={CheckCode}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};
