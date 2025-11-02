import { useNavigation } from '@react-navigation/native';
import React from 'react';

import { useSoftKeyboardEffect } from '@/core/keyboard';
import { FocusAwareStatusBar } from '@/ui';

import { CheckCodeForm } from './check-code-form';

export const CheckCode = ({ route }: any) => {
  useSoftKeyboardEffect();

  const { email } = route.params;
  const { navigate } = useNavigation();

  const onSubmit = async (data: any) => {
    navigate('ResetPassword', { code: data.codigo, email });
  };

  return (
    <>
      <FocusAwareStatusBar />
      <CheckCodeForm onSubmit={onSubmit} isLoading={false} />
    </>
  );
};
