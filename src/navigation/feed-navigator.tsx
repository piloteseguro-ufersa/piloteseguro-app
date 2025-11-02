import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';

import { Feed } from '@/screens';

const Stack = createNativeStackNavigator();

export const FeedNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Group>
        <Stack.Screen name="Feed" component={Feed} />
      </Stack.Group>
    </Stack.Navigator>
  );
};
