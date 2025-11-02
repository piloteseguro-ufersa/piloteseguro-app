/* eslint-disable max-lines-per-function */
import { zodResolver } from '@hookform/resolvers/zod';
import type { SetStateAction } from 'react';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Modal } from 'react-native';
import { z } from 'zod';

import { useCertificate, useIsCertificate } from '@/api';
import { getToken } from '@/core/auth/utils';
import { Button, ControlledInputMask, Text, View } from '@/ui';

type Props = {
  openModal: boolean;
  setOpenModal: React.Dispatch<SetStateAction<boolean>>;
};

const schema = z.object({
  cpf: z.string({ required_error: 'Cpf: campo obirgatório' }),
});

type FormType = z.infer<typeof schema>;

export const CertificateModal = ({ openModal, setOpenModal }: Props) => {
  const [certificatedRequest, setCertificatedRequest] = useState(false);
  const { mutate: certificate, isSuccess, isLoading } = useCertificate();

  const { data: isCertificate, refetch: refechIsCertificate } =
    useIsCertificate();

  const { handleSubmit, control } = useForm<FormType>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (isSuccess && !isCertificate) {
      setCertificatedRequest(true);
    }
  }, [isSuccess, isCertificate]);

  const submit = (data: FormType) => {
    certificate(
      { cpf: data.cpf },
      {
        onSuccess: (response) => {
          console.log(response);
          setCertificatedRequest(true);
        },
        onError: (error) => {
          console.log(error);
        },
      }
    );
  };

  const submitAgain = (data: FormType) => {
    certificate(
      { cpf: data.cpf },
      {
        onSuccess: (response) => {
          console.log(response);
          setCertificatedRequest(false);
          setOpenModal(false);
        },
        onError: (error) => {
          console.log(error);
        },
      }
    );
  };

  return (
    <Modal animationType="slide" transparent visible={openModal}>
      <View
        className="absolute 
        bottom-0 
        flex h-[100%] 
        w-full 
        items-center 
        justify-center 
        rounded-xl 
        border-gray-400 
        bg-gray-900/75
        shadow-2xl
        "
      >
        {!certificatedRequest ? (
          <View className="absolute bottom-0 h-[50%] w-[100%] rounded-t-2xl bg-white p-4">
            <View className="my-auto">
              <Text
                variant="h3"
                className="mx-auto mb-4 font-bold text-blue-400"
              >
                Solicitação de Certificado
              </Text>
              <Text variant="sm" className="mx-auto mb-2 text-gray-600">
                O certificado será enviado para o email:
              </Text>
              <Text className="mx-auto text-gray-400">
                {getToken().user.email}
              </Text>
              <View className="my-2 w-full border-t border-gray-400" />
              <View>
                <ControlledInputMask
                  testID="cpf-input"
                  control={control}
                  name="cpf"
                  label="* Cpf"
                  placeholder="Ex: XXX.XXX.XXX-XX"
                  mask={[
                    /\d/,
                    /\d/,
                    /\d/,
                    '.',
                    /\d/,
                    /\d/,
                    /\d/,
                    '.',
                    /\d/,
                    /\d/,
                    /\d/,
                    '-',
                    /\d/,
                    /\d/,
                  ]}
                />
              </View>
              <Button
                loading={isLoading}
                testID="escolher-galeria-button"
                label="SOLICITAR CERTIFICADO"
                disabled={isLoading}
                onPress={handleSubmit(submit)}
                variant="secondary"
              />
              <Button
                testID="escolher-galeria-button"
                label="VOLTAR"
                onPress={() => {
                  setOpenModal(false);
                }}
                variant="outline"
              />
            </View>
          </View>
        ) : (
          <View className="absolute bottom-0 h-[50%] w-[100%] rounded-t-2xl bg-white p-4">
            <View className="my-auto">
              <Text
                variant="h3"
                className="mx-auto mb-4 font-bold text-blue-400"
              >
                Certificado solicitado
              </Text>
              <Text
                variant="sm"
                className="mx-auto mb-2 text-center text-gray-600"
              >
                {isCertificate
                  ? 'O certificado já foi solicitado anteriormente e enviado para o email:'
                  : 'O certificado foi enviado para o email:'}
              </Text>
              <Text className="mx-auto mb-2 text-gray-400">
                {getToken().user.email}
              </Text>
              <View>
                <ControlledInputMask
                  testID="cpf-input"
                  control={control}
                  name="cpf"
                  label="* Cpf"
                  placeholder="Ex: XXX.XXX.XXX-XX"
                  mask={[
                    /\d/,
                    /\d/,
                    /\d/,
                    '.',
                    /\d/,
                    /\d/,
                    /\d/,
                    '.',
                    /\d/,
                    /\d/,
                    /\d/,
                    '-',
                    /\d/,
                    /\d/,
                  ]}
                />
              </View>
              {isCertificate ? (
                <Button
                  loading={isLoading}
                  testID="escolher-galeria-button"
                  label="SOLICITAR NOVAMENTE"
                  disabled={isLoading}
                  onPress={handleSubmit(submitAgain)}
                  variant="secondary"
                />
              ) : null}
              <Button
                testID="escolher-galeria-button"
                label="FECHAR"
                onPress={() => {
                  refechIsCertificate();
                  setOpenModal(false);
                  setCertificatedRequest(false);
                }}
                variant="outline"
              />
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
};
