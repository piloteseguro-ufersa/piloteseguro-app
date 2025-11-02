import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { Keyboard, TouchableWithoutFeedback } from 'react-native';
import * as z from 'zod';

import { HeaderAuth } from '@/ui';
import { Button, ControlledInput, Link, View } from '@/ui';

const schema = z.object({
  name: z.string().optional(),
  email: z
    .string({
      required_error: 'Email: campo obrigatório',
    })
    .email('E-mail: formato inválido'),
  password: z.string({
    required_error: 'Senha: campo obrigatório',
  }),
});

export type FormType = z.infer<typeof schema>;

export type LoginFormProps = {
  onSubmit?: SubmitHandler<FormType>;
  isLoading?: boolean;
};

export const LoginForm = ({
  onSubmit = () => {},
  isLoading,
}: LoginFormProps) => {
  const { handleSubmit, control } = useForm<FormType>({
    resolver: zodResolver(schema),
  });
  const { navigate } = useNavigation();
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View className="flex-1 bg-gray-900">
        <HeaderAuth className="h-[40vh]" />
        <View className="h-[100%] rounded-t-3xl bg-white p-4">
          <View className="mt-8">
            <ControlledInput
              testID="email-input"
              control={control}
              name="email"
              label="E-mail"
              placeholder="Ex: email@dominio.com"
            />
            <ControlledInput
              testID="password-input"
              control={control}
              name="password"
              label="Senha"
              placeholder="******"
              secureTextEntry={true}
            />
            <Button
              disabled={isLoading}
              testID="login-button"
              label="ENTRAR"
              onPress={handleSubmit(onSubmit)}
              variant="secondary"
              loading={isLoading}
            />
            <Link
              text="Esqueci minha senha !"
              className="mx-auto mt-4 mb-1 font-semibold text-blue-900"
              onPress={() => {
                navigate('ForgotPassword');
              }}
            />
            <Link
              text="Não tenho cadastro"
              className="mx-auto"
              onPress={() => {
                navigate('SignUp');
              }}
            />
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};
