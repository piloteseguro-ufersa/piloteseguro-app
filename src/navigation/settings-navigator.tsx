import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';

import { Settings } from '@/screens';
import { EditProfile } from '@/screens/editprofile';

import type { AllStackParamList } from './types';

const Stack = createNativeStackNavigator<AllStackParamList>();

export const SettingsNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Settings"
        component={Settings}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfile}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};
