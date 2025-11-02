import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { ControlledInputMask, Text } from '@/ui';
import { Button, Link, View } from '@/ui';
import { ScrollView } from '@/ui';

const schema = z.object({
  codigo: z.string({
    required_error: 'Código: campo obrigatório',
  }),
});

export type FormType = z.infer<typeof schema>;

export type CheckCodeFormProps = {
  onSubmit?: any;
  isLoading: boolean;
};

export const CheckCodeForm = ({
  onSubmit = () => {},
  isLoading,
}: CheckCodeFormProps) => {
  const { handleSubmit, control } = useForm<FormType>({
    resolver: zodResolver(schema),
  });

  const { navigate } = useNavigation();

  const submit = async (data: FormType) => {
    console.log('verificar código' + data);
    await onSubmit(data);
  };

  return (
    <>
      <View className="flex-1">
        <ScrollView className="mt-8 h-full bg-white p-4">
          <View>
            <Text variant="h3" className="mb-4 font-bold text-yellow-500">
              Acesse seu e-mail
            </Text>
            <Text variant="sm" className="mb-4 text-gray-600">
              Digite abaixo o código de 6 dígitos que enviamos para o seu
              e-mail.
            </Text>

            {/**
              *  <Link
              className="mx-auto mb-1 font-semibold text-blue-900"
              text="Reenviar código"
              onPress={() => {
                console.log('a');
              }}
            />
              * 
            */}

            <View className="mx-24">
              <ControlledInputMask
                testID="cnh-input"
                control={control}
                name="codigo"
                label=""
                placeholder="Ex: 999999"
                mask={[/\d/, /\d/, /\d/, /\d/, /\d/, /\d/]}
              />
            </View>

            <Button
              disabled={isLoading}
              testID="escolher-galeria-button"
              label="CONTINUAR"
              onPress={handleSubmit(submit)}
              variant="secondary"
            />
            <Link
              className="mx-auto mb-8 font-semibold text-blue-900"
              text="Voltar"
              onPress={() => {
                navigate('ForgotPassword');
              }}
            />
          </View>
        </ScrollView>
      </View>
    </>
  );
};
