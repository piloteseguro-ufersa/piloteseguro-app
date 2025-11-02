import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { useToast } from 'react-native-toast-notifications';
import * as z from 'zod';

import { Text } from '@/ui';
import { Button, ControlledInput, Link, View } from '@/ui';
import { ScrollView } from '@/ui';

const schema = z.object({
  password: z
    .string({
      required_error: 'Senha: campo obrigatório',
    })
    .min(6, { message: 'Informe no mínimo 6 caracteres' }),
  confirmPassword: z
    .string({
      required_error: 'Senha: campo obrigatório',
    })
    .min(6, { message: 'Informe no mínimo 6 caracteres' }),
});

export type FormType = z.infer<typeof schema>;

export type ResetPasswordFormProps = {
  onSubmit?: SubmitHandler<FormType>;
  isLoading: boolean;
};

export const ResetPasswordForm = ({
  onSubmit = () => {},
  isLoading,
}: ResetPasswordFormProps) => {
  const { handleSubmit, control } = useForm<FormType>({
    resolver: zodResolver(schema),
  });
  const toast = useToast();
  const { navigate } = useNavigation();

  const submit = async (data: FormType) => {
    if (data.confirmPassword !== data.password) {
      toast.show('As senhas estão diferentes !', {
        type: 'danger',
        duration: 4000,
      });
    } else {
      await onSubmit(data);
    }
  };

  return (
    <>
      <View className="flex-1">
        <ScrollView className="mt-8 h-full bg-white p-4">
          <Text variant="h3" className="mb-4 font-bold text-yellow-500">
            Redefina sua senha
          </Text>
          <Text variant="sm" className="mb-4 text-gray-600">
            Agora é o momento de criar uma nova senha para acessar o Pilote
            Seguro!
          </Text>

          <ControlledInput
            testID="password-input"
            control={control}
            name="password"
            label="Senha"
            placeholder="************"
            secureTextEntry={true}
          />
          <ControlledInput
            testID="confirm-password-input"
            control={control}
            name="confirmPassword"
            label="Confirmar sua Senha"
            placeholder="************"
            secureTextEntry={true}
          />
          <Button
            disabled={isLoading}
            testID="login-button"
            label="CONFIRMAR ALTERAÇÃO"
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
