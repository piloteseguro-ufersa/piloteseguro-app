// ...existing code de feed-navigator.tsx...
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';

import RankingScreen from '@/screens/ranking';

const Stack = createNativeStackNavigator();

export const RankingNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Group>
        <Stack.Screen name="NewRanking" component={RankingScreen} />
      </Stack.Group>
    </Stack.Navigator>
  );
};
