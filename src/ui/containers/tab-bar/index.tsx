import React from 'react';
import type { SvgProps } from 'react-native-svg';

import { Text, TouchableOpacity, View } from '@/ui/core';
import { Module as ModuleIcon, Settings as SettingsIcon } from '@/ui/icons';
import RankingIcon from '@/ui/icons/ranking-icon';
import ScoreIcon from '@/ui/icons/score-icon';

type TabParamList = {
  Modulos: undefined;
  Certificado: undefined;
  Ranking: undefined;
  Config: undefined;
};

type BarIconType = {
  name: keyof TabParamList;
  color: string;
};

type TabIconsType = {
  [key in keyof TabParamList]: (props: SvgProps) => JSX.Element;
};

const tabsIcons: TabIconsType = {
  Modulos: (props: SvgProps) => <ModuleIcon {...props} />,
  Certificado: (props: SvgProps) => <RankingIcon {...props} />,
  Ranking: (props: SvgProps) => <ScoreIcon {...props} />,
  Config: (props: SvgProps) => <SettingsIcon {...props} />,
};

const BarIcon = ({ color, name, ...reset }: BarIconType) => {
  const Icon = tabsIcons[name];
  return <Icon color={color} {...reset} />;
};

export function MyTabBar({ state, descriptors, navigation }: any) {
  return (
    <View
      className={`absolute bottom-0 flex h-[6vh] w-full flex-row bg-[#FECE48] px-4 pt-2`}
    >
      {state.routes.map((route: any, index: any) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate({ name: route.name, merge: true });
          }
        };

        return (
          <TouchableOpacity
            key={index}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            className="flex-1"
          >
            <View>
              <View
                className={`flex h-8 flex-row items-center justify-center rounded-xl ${
                  isFocused ? 'bg-white' : ''
                } `}
              >
                <BarIcon name={route.name} color="#2D3748" />
                {isFocused ? (
                  <Text variant="xs" className="ml-1 text-gray-900">
                    {label}
                  </Text>
                ) : null}
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
