/* eslint-disable max-lines-per-function */
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { Linking } from 'react-native';
import { getUniqueId } from 'react-native-device-info';
import { useToast } from 'react-native-toast-notifications';
import * as z from 'zod';

import { useStates } from '@/api';
import { useCities } from '@/api/city';
import { useFirstTimeScreen } from '@/core/hooks/use-first-time-screen';
import { ControlledSelect, Text } from '@/ui';
import { Button, ControlledInput, Link, View } from '@/ui';
import { ScrollView } from '@/ui';
const schema = z.object({
  name: z
    .string({ required_error: 'Nome: campo obrigatório' })
    .min(1, { message: 'Nome: campo obrigatório' }),
  email: z
    .string({
      required_error: 'Email: campo obrigatório',
    })
    .email('E-mail: formato inválido'),
  stateId: z.string({ required_error: 'Uf: campo obrigatório' }).optional(),
  cityId: z.string({ required_error: 'Cidade: campo obrigatório' }),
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
  deviceId: z.string().optional(),
});

export type FormType = z.infer<typeof schema>;

export type SignUpFormProps = {
  onSubmit?: SubmitHandler<FormType>;
  isLoading: boolean;
};

export const SignUpForm = ({
  onSubmit = () => {},
  isLoading,
}: SignUpFormProps) => {
  const { handleSubmit, control, setValue } = useForm<FormType>({
    resolver: zodResolver(schema),
  });

  const [__, setFirstTimeScreen] = useFirstTimeScreen();
  const { navigate } = useNavigation();
  const toast = useToast();

  const [selectedState, setSelectedState] = useState('');
  const { data: allStates } = useStates();
  const { data: allCities } = useCities({
    variables: { state: selectedState },
  });

  const submit = async (data: FormType) => {
    if (data.confirmPassword !== data.password) {
      toast.show('As senhas estão diferentes !', {
        type: 'danger',
        duration: 4000,
      });
    } else {
      await onSubmit({ ...data, deviceId: await getUniqueId() });
    }
  };

  useEffect(() => {
    setFirstTimeScreen('Login');
  }, [setFirstTimeScreen]);

  return (
    <View className="flex-1">
      <ScrollView className="mt-8 h-full bg-white p-4">
        <Text variant="h3" className="mb-4 font-bold text-yellow-500">
          Cadastre-se!
        </Text>
        <Text variant="sm" className="mb-4 text-gray-600">
          Informe seus dados a seguir para inicarmos sua jornada no Pilote
          Seguro!
        </Text>
        <ControlledInput
          testID="name-input"
          control={control}
          name="name"
          label="Nome Completo"
          placeholder="Ex: Francisco Alves Lima"
        />
        <ControlledInput
          testID="email-input"
          control={control}
          name="email"
          label="E-mail"
          placeholder="Ex: email@dominio.com"
        />
        <ControlledSelect
          control={control}
          name="stateId"
          value={selectedState}
          options={allStates}
          label="* Estado"
          onSelect={(data: any) => {
            setSelectedState(data);
            setValue('stateId', data);
          }}
        />
        <ControlledSelect
          disabled={selectedState ? false : true}
          control={control}
          name="cityId"
          options={allCities}
          label="* Cidade"
        />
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
          label="CADASTRAR"
          onPress={handleSubmit(submit)}
          variant="secondary"
          loading={isLoading}
        />
        <Text variant="xs" className="mb-4 mt-2 text-gray-600">
          Ao confirmar meu cadastro estou de acordo com a nossa{' '}
          <Link
            className="text-xs text-blue-400"
            text="política de privacidade"
            onPress={() => {
              Linking.openURL('https://piloteseguro.ufersa.edu.br/privacy');
            }}
          />{' '}
          e{' '}
          <Link
            className="text-xs text-blue-400"
            text="termos de uso"
            onPress={() => {
              Linking.openURL('https://piloteseguro.ufersa.edu.br/terms');
            }}
          />
          .
        </Text>
        <Link
          className="mx-auto mb-8 font-semibold text-blue-900"
          text="Eu já tenho cadastro"
          onPress={() => {
            navigate('Login');
          }}
        />
      </ScrollView>
    </View>
  );
};
