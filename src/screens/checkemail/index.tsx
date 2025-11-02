import React from 'react';
import { useToast } from 'react-native-toast-notifications';

import { useResendEmail } from '@/api';
import { useSoftKeyboardEffect } from '@/core/keyboard';
import { FocusAwareStatusBar } from '@/ui';

import type { CheckEmailFormProps } from './checkemail-form';
import { CheckEmailForm } from './checkemail-form';
export const CheckEmail = () => {
  useSoftKeyboardEffect();
  const toast = useToast();
  const {
    mutate: resendEmail,
    isError,
    isSuccess,
    isLoading,
  }: any = useResendEmail();

  const onSubmit: CheckEmailFormProps['onSubmit'] = async (dataForm: any) => {
    const variables = { email: dataForm.email };
    resendEmail({ variables });
  };

  if (isError) {
    toast.show('Erro ao realizar a operação !', {
      type: 'danger',
      duration: 4000,
    });
  }

  if (isSuccess) {
    toast.show(
      'E-mail de confirmação enviado. Por favor, verifique seu e-mail !',
      {
        type: 'success',
        duration: 4000,
      }
    );
  }

  return (
    <>
      <FocusAwareStatusBar />
      <CheckEmailForm onSubmit={onSubmit} isLoading={isLoading} />
    </>
  );
};
