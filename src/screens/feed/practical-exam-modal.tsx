/* eslint-disable max-lines-per-function */
import { format } from 'date-fns';
import type { SetStateAction } from 'react';
import React, { useState } from 'react';
import { Modal } from 'react-native';
import { useToast } from 'react-native-toast-notifications';

import { useEnrollment } from '@/api';
import { Button, Text, View } from '@/ui';

import { ContentResposneSecondPhase } from './content-second-phase';

type Props = {
  openModal: boolean;
  setOpenModal: React.Dispatch<SetStateAction<boolean>>;
  user: any;
  isRegistrationPeriod: boolean;
  releaseDate: any;
};

export const PraticalExamModal = ({
  openModal,
  setOpenModal,
  user,
  isRegistrationPeriod,
  releaseDate,
}: Props) => {
  const toast = useToast();
  const [examdRequest, setExamRequest] = useState(false);
  const [responseSecondPhase, setResponseSecondPhase] = useState<any>(null);
  const { mutate: requestEnrollment, isLoading } = useEnrollment();

  const registerSecondPhase = async () => {
    if (!user.city) {
      toast.show('Atualize seu cadastro !', {
        type: 'danger',
        duration: 4000,
      });

      return null;
    }

    const variables = { cityId: user.city.id };
    requestEnrollment(variables, {
      onSuccess: (response) => {
        setResponseSecondPhase(response.res);
        setExamRequest(true);
      },
      onError: (error) => {
        console.log(error);
      },
    });
  };

  const getFormatDate = (date: any) => {
    //@ts-ignore
    return format(date, 'dd/MM/yyyy');
  };

  const getFormatHour = (date: any) => {
    //@ts-ignore
    return format(date, 'HH:mm');
  };

  if (isRegistrationPeriod) {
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
          {!examdRequest ? (
            <View className="absolute bottom-0 h-[60%] w-[100%] rounded-t-2xl bg-white p-4">
              <View className="my-auto">
                <Text
                  variant="h3"
                  className="mx-auto mb-4 font-bold text-blue-400"
                >
                  Segunda Fase
                </Text>
                <Text
                  variant="sm"
                  className="mx-auto mb-4 text-center text-gray-600"
                >
                  A segunda fase do curso Pilote Seguro ocorrerá de forma
                  presencial, no qual o piloto participará de duas oficinas:{' '}
                  <Text variant="sm" className="font-semibold text-gray-600">
                    Primeiros Socorros
                  </Text>{' '}
                  e{' '}
                  <Text variant="sm" className="font-semibold text-gray-600">
                    Circuito de Moto
                  </Text>
                  {'.'}
                </Text>
                <Text
                  variant="sm"
                  className="mx-auto mb-4 text-center text-gray-600"
                >
                  As vagas são limitadas. Clique em{' '}
                  <Text className="font-semibold text-gray-600">
                    QUERO ME INSCREVER
                  </Text>{' '}
                  para verificar se sua cidade foi contemplada e realizar sua
                  inscrição!
                </Text>
                <View className="mb-2 w-full border-t-2 border-gray-200 p-2">
                  <Text className="mx-auto font-semibold text-gray-600">
                    Cidade do Motociclista:
                  </Text>
                  <Text className="mx-auto text-gray-400">
                    {user.city ? user.city.name : ''}
                  </Text>
                </View>
                <Button
                  disabled={isLoading}
                  loading={isLoading}
                  testID="escolher-galeria-button"
                  label="QUERO ME INSCREVER"
                  onPress={registerSecondPhase}
                  variant="secondary"
                />
                <Button
                  testID="escolher-galeria-button"
                  label="VOLTAR"
                  onPress={() => {
                    setOpenModal(false);
                    setExamRequest(false);
                  }}
                  variant="outline"
                />
              </View>
            </View>
          ) : (
            <ContentResposneSecondPhase
              responseSecondPhase={responseSecondPhase}
              setOpenModal={setOpenModal}
              setExamRequest={setExamRequest}
              city={user.city}
            />
          )}
        </View>
      </Modal>
    );
  } else {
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
          <View className="absolute bottom-0 h-[60%] w-[100%] rounded-t-2xl bg-white p-4">
            <View className="my-auto">
              <Text
                variant="h3"
                className="mx-auto mb-4 font-bold text-blue-400"
              >
                Segunda Fase
              </Text>
              <Text
                variant="sm"
                className="mx-auto mb-4 text-center text-gray-600"
              >
                As inscrições para a segunda fase do projeto pilote seguro
                acontecerão em:{' '}
                <Text className="mx-auto mb-4 text-center font-semibold text-gray-600">
                  {getFormatDate(releaseDate)}
                  {' às '}
                  {getFormatHour(releaseDate)}
                  {'.'}
                </Text>
              </Text>

              <Text
                variant="sm"
                className="mx-auto mb-4 text-center text-gray-600"
              >
                Tente novamente após o período informado !
              </Text>

              <Button
                testID="escolher-galeria-button"
                label="FECHAR"
                onPress={() => {
                  setOpenModal(false);
                  setExamRequest(false);
                }}
                variant="outline"
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  }
};
