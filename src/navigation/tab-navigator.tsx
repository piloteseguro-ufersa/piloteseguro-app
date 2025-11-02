/* eslint-disable react/no-unstable-nested-components */
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { ComponentType } from 'react';
import * as React from 'react';

import { MyTabBar } from '@/ui';

import { FeedNavigator } from './feed-navigator';
import { ModuleNavigator } from './module-navigator';
import { RankingNavigator } from './ranking-navigatior';
import { SettingsNavigator } from './settings-navigator';

type TabParamList = {
  Modulos: undefined;
  Certificado: undefined;
  Ranking: undefined;
  Config: undefined;
};

type TabType = {
  name: keyof TabParamList;
  component: ComponentType<any>;
  label: string;
};

const Tab = createBottomTabNavigator<TabParamList>();

export type TabList<T extends keyof TabParamList> = {
  navigation: NativeStackNavigationProp<TabParamList, T>;
  route: RouteProp<TabParamList, T>;
};

const tabs: TabType[] = [
  {
    name: 'Modulos',
    component: ModuleNavigator,
    label: 'Aulas',
  },
  {
    name: 'Certificado',
    component: FeedNavigator,
    label: 'Pontos',
  },
  {
    name: 'Ranking',
    component: RankingNavigator,
    label: 'Ranking',
  },
  {
    name: 'Config',
    component: SettingsNavigator,
    label: 'Config',
  },
];

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={() => ({
        tabBarStyle: {
          borderTopWidth: 0,
        },
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: false,
      })}
      tabBar={(props) => <MyTabBar {...props} />}
    >
      <Tab.Group
        screenOptions={{
          headerShown: false,
        }}
      >
        {tabs.map(({ name, component, label }) => {
          return (
            <Tab.Screen
              key={name}
              name={name}
              component={component}
              options={{
                title: label,
                tabBarTestID: `${name}-tab`,
              }}
            />
          );
        })}
      </Tab.Group>
    </Tab.Navigator>
  );
};
