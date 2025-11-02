import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { useToast } from 'react-native-toast-notifications';

import { useLogin } from '@/api/login';
import { useAuth } from '@/core';
import { useSoftKeyboardEffect } from '@/core/keyboard';
import { FocusAwareStatusBar } from '@/ui';
import { getFormatDate } from '@/utils/utils';

import type { LoginFormProps } from './login-form';
import { LoginForm } from './login-form';

export const Login = () => {
  const signIn = useAuth.use.signIn();
  const { mutate: login, isLoading } = useLogin();
  const toast = useToast();
  const { navigate } = useNavigation();

  useSoftKeyboardEffect();

  const OnSubmit: LoginFormProps['onSubmit'] = (data) => {
    login(data, {
      onSuccess: (response) => {
        signIn({
          access: response.header['set-cookie'][0],
          refresh: 'refresh-token',
          user: {
            id: response.user.id,
            name: response.user.person.name,
            email: response.user.email,
            telephone: response.user.person.telephone,
            cpf: response.user.person.cpf,
            cnh: response.user.person.cnh,
            birthDate: getFormatDate(response.user.person.birthDate),
            gender: response.user.person.gender,
            zipCode: response.user.person.zipCode,
            street: response.user.person.street,
            addressNumber: response.user.person.addressNumber,
            addressComplement: response.user.person.addressComplement,
            district: response.user.person.district,
            city: response.user.person.city,
            imageCnh: response.user.person.cnhUrl,
            imageResidence: response.user.person.addressProofUrl,
            avatar: response.user.profileImgUrl,
            accident: response.user.person.accident,
          },
        });
      },
      onError: (error) => {
        if (error.toString().substring(7, 8) === '2') {
          toast.show('O e-mail ou senha estão errados !', {
            type: 'danger',
            duration: 4000,
          });
        } else if (error.toString().substring(7, 8) === '1') {
          navigate('CheckEmail');
        } else {
          toast.show('Erro ao realizar a operação !', {
            type: 'danger',
            duration: 4000,
          });
        }
      },
    });
  };

  return (
    <>
      <FocusAwareStatusBar />
      <LoginForm onSubmit={OnSubmit} isLoading={isLoading} />
    </>
  );
};
