import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Text } from '@/ui';
import { Button, ControlledInput, Link, View } from '@/ui';
import { ScrollView } from '@/ui';

const schema = z.object({
  email: z
    .string({
      required_error: 'Email: campo obrigatório',
    })
    .email('E-mail: formato inválido'),
});

export type FormType = z.infer<typeof schema>;

export type ForgotPasswordFormProps = {
  onSubmit?: SubmitHandler<FormType>;
  isLoading: boolean;
};

export const ForgotPasswordForm = ({
  onSubmit = () => {},
  isLoading,
}: ForgotPasswordFormProps) => {
  const { handleSubmit, control, reset } = useForm<FormType>({
    resolver: zodResolver(schema),
  });

  const { navigate } = useNavigation();

  const submit = async (data: FormType) => {
    await onSubmit(data);
    reset();
  };

  return (
    <>
      <View className="flex-1">
        <ScrollView className="mt-16 h-full bg-white p-4">
          <Text variant="h3" className="mb-4 font-bold text-yellow-500">
            Esqueceu a senha?
          </Text>
          <Text variant="sm" className="mb-4 text-gray-600">
            Digite o e-mail cadastrado. Enviaremos um código de recuperação para
            você.
          </Text>
          <ControlledInput
            testID="email-input"
            control={control}
            name="email"
            label="E-mail"
            placeholder="Ex: email@dominio.com"
          />

          <Button
            disabled={isLoading}
            testID="login-button"
            label="ENVIAR E-MAIL"
            onPress={handleSubmit(submit)}
            variant="secondary"
            loading={isLoading}
          />

          <Link
            className="mx-auto mb-8 font-semibold text-blue-900"
            text="Ir para o Login"
            onPress={() => {
              navigate('Login');
            }}
          />
        </ScrollView>
      </View>
    </>
  );
};
