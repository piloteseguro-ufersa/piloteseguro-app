import React from 'react';

import { useIsFirstTime } from '@/core/hooks';
import { useFirstTimeScreen } from '@/core/hooks/use-first-time-screen';
import { Button, FocusAwareStatusBar, SafeAreaView, View } from '@/ui';
import Logo from '@/ui/icons/logo';

export const Onboarding = () => {
  const [_, setIsFirstTime] = useIsFirstTime();
  const [__, setFirstTimeScreen] = useFirstTimeScreen();
  return (
    <View className="flex h-full items-center  justify-center bg-gray-900">
      <FocusAwareStatusBar />

      <View className="bg-gray-900">
        <Logo />
      </View>
      <SafeAreaView className="mt-6">
        <Button
          variant="secondary"
          label="COMEÇAR"
          onPress={() => {
            setFirstTimeScreen('SignUp');
            setIsFirstTime(false);
          }}
        />
        <Button
          className="my-2 flex-row items-center justify-center rounded-full border border-white py-1 px-4 text-[12px]"
          variant="outline_quinary"
          label="Já tenho uma conta"
          onPress={() => {
            setIsFirstTime(false);
          }}
        />
      </SafeAreaView>
    </View>
  );
};
