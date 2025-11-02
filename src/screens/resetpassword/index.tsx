import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { useToast } from 'react-native-toast-notifications';

import { useResetPassword } from '@/api';
import { useSoftKeyboardEffect } from '@/core/keyboard';
import { FocusAwareStatusBar } from '@/ui';

import type { ResetPasswordFormProps } from './reset-password-form';
import { ResetPasswordForm } from './reset-password-form';

export const ResetPassword = ({ route }: any) => {
  useSoftKeyboardEffect();

  const { code, email } = route.params;
  const { navigate } = useNavigation();
  const toast = useToast();
  const {
    mutate: resetPassword,
    isSuccess,
    isError,
    isLoading,
  } = useResetPassword();

  const error = () => {
    toast.show('Código inválido !', {
      type: 'danger',
      duration: 4000,
    });
  };

  if (isError) {
    error();
  }

  useEffect(() => {
    if (isSuccess) {
      navigate('Login');
    }
  }, [isSuccess, navigate]);

  const onSubmit: ResetPasswordFormProps['onSubmit'] = async (data) => {
    resetPassword({ code, email, newPassword: data.password });
  };

  return (
    <>
      <FocusAwareStatusBar />
      <ResetPasswordForm onSubmit={onSubmit} isLoading={isLoading} />
    </>
  );
};
