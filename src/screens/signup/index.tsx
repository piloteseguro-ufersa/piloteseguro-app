import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { useToast } from 'react-native-toast-notifications';

import { useAddUser } from '@/api/users';
import { useSoftKeyboardEffect } from '@/core/keyboard';
import { FocusAwareStatusBar } from '@/ui';

import type { SignUpFormProps } from './signup-form';
import { SignUpForm } from './signup-form';

export const SignUp = () => {
  useSoftKeyboardEffect();
  const toast = useToast();
  const { navigate } = useNavigation();
  const { mutate: addUser, isError, isSuccess, isLoading }: any = useAddUser();

  const onSubmit: SignUpFormProps['onSubmit'] = async (data) => {
    addUser(data);
  };

  if (isError) {
    toast.show('Já existe um cadastro neste aparelho !', {
      type: 'danger',
      duration: 4000,
    });
  }

  if (isSuccess) {
    navigate('CheckEmail');
  }

  return (
    <>
      <FocusAwareStatusBar />
      <SignUpForm onSubmit={onSubmit} isLoading={isLoading} />
    </>
  );
};
