import React from 'react';
import { Avatar } from 'react-native-elements';

import { Text, View } from '@/ui';

export const HeaderProgress = ({ user }: any) => {
  return (
    <View className="mt-[44px] h-[10vh] justify-center px-4">
      <View className="flex flex-row gap-4">
        <View className="flex flex-col justify-center">
          {user.avatar ? (
            <Avatar rounded size="medium" source={{ uri: user.avatar }} />
          ) : null}
        </View>
        <View className="flex flex-col justify-center">
          <Text className="font-semibold text-white">
            {user.name ? user.name.split(' ')[0] : ''}
          </Text>
          <Text className="font-semibold text-white">
            {user.city ? user.city.name : ''}
            {user.city ? ', ' + user.city.state.abbreviation : ''}
          </Text>
        </View>
      </View>
    </View>
  );
};
