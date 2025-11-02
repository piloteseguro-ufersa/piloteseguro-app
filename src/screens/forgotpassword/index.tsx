import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { useToast } from 'react-native-toast-notifications';

import { useForgotPassword } from '@/api';
import { useSoftKeyboardEffect } from '@/core/keyboard';
import { FocusAwareStatusBar } from '@/ui';

import type { ForgotPasswordFormProps } from './forgot-password-form';
import { ForgotPasswordForm } from './forgot-password-form';

export const ForgotPassword = () => {
  useSoftKeyboardEffect();

  const [email, setEmail] = useState('');
  const { navigate } = useNavigation();
  const toast = useToast();
  const {
    mutate: forgotPassword,
    isSuccess,
    isError,
    isLoading,
  } = useForgotPassword();

  useEffect(() => {
    if (isSuccess) {
      navigate('CheckCode', {
        email: email,
      });
    }
  }, [email, isSuccess, navigate]);

  useEffect(() => {
    if (isError) {
      toast.show('Usuário não encontrado !', {
        type: 'danger',
        duration: 4000,
      });
    }
  }, [isError, toast]);

  const onSubmit: ForgotPasswordFormProps['onSubmit'] = async (dataForm) => {
    setEmail(dataForm.email);
    forgotPassword({ ...dataForm });
  };

  return (
    <>
      <FocusAwareStatusBar />
      <ForgotPasswordForm onSubmit={onSubmit} isLoading={isLoading} />
    </>
  );
};
