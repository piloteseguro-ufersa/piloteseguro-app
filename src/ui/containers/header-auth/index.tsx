import React from 'react';

import { View } from '@/ui/core';
import Logo from '@/ui/icons/logo';

type Props = {
  className: string;
};

export const HeaderAuth = ({ className }: Props) => {
  return (
    <View className={`justify-center ${className}`}>
      <View className="mx-auto mt-12">
        <Logo />
      </View>
    </View>
  );
};
