import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';

import {
  Challenge,
  Content,
  EditProfile,
  Profile,
  Questions,
  Style,
  Topics,
} from '@/screens';

const Stack = createNativeStackNavigator();

export const ModuleNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Group>
        <Stack.Screen name="Modules" component={Style} />
        <Stack.Screen name="Topics" component={Topics} />
        <Stack.Screen name="EditProfile" component={EditProfile} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Content" component={Content} />
        <Stack.Screen name="Questions" component={Questions} />
        <Stack.Screen name="Challenge" component={Challenge} />
      </Stack.Group>
    </Stack.Navigator>
  );
};
