import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Text } from '@/ui';
import { Button, ControlledInput, View } from '@/ui';
const schema = z.object({
  email: z
    .string({
      required_error: 'Email: campo obrigatório',
    })
    .email('E-mail: formato inválido'),
});

export type FormType = z.infer<typeof schema>;

export type CheckEmailFormProps = {
  onSubmit?: SubmitHandler<FormType>;
  isLoading: boolean;
};

export const CheckEmailForm = ({
  onSubmit = () => {},
  isLoading,
}: CheckEmailFormProps) => {
  const { handleSubmit, control, reset } = useForm<FormType>({
    resolver: zodResolver(schema),
  });

  const { navigate } = useNavigation();

  const submit = async (data: FormType) => {
    onSubmit(data);
    reset();
  };

  return (
    <View className="flex-1">
      <View className="mt-8 flex h-full justify-center bg-white px-12">
        <Text variant="h3" className="mx-auto mb-4 font-bold text-yellow-500">
          Verifique seu email!
        </Text>
        <Text variant="sm" className="mb-4 text-gray-600">
          <Text className="font-semibold">
            Enviamos um link para o seu e-mail.
          </Text>{' '}
          Clique sobre ele para validar seu cadastro.
        </Text>
        <Button
          testID="login-button"
          label="IR PARA O LOGIN"
          onPress={() => navigate('Login')}
          variant="secondary"
          loading={isLoading}
        />
        <ControlledInput
          testID="email-input"
          control={control}
          name="email"
          label="E-mail"
          placeholder="Ex: email@dominio.com"
        />
        <Button
          testID="login-button"
          label="REENVIAR E-MAIL"
          onPress={handleSubmit(submit)}
          variant="outline"
          loading={isLoading}
        />
      </View>
    </View>
  );
};
