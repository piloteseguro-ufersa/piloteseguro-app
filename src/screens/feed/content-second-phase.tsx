/* eslint-disable max-lines-per-function */
import React from 'react';
import { Linking } from 'react-native';

import { Button, Link, Text, View } from '@/ui';

const Footer = () => {
  return (
    <Text variant="xs" className="m-auto text-center text-gray-600">
      Acesse o site:{' '}
      <Link
        className="text-xs text-blue-400"
        text="piloteseguro.com.br/segundafase"
        onPress={() => {
          Linking.openURL('https://piloteseguro.com.br/segundafase');
        }}
      />{' '}
      para obter mais informações sobre a segunda fase na sua cidade.
    </Text>
  );
};

type ContentProps = {
  responseSecondPhase: any;
  city: any;
};

const Content = ({ responseSecondPhase, city }: ContentProps) => {
  switch (responseSecondPhase.code) {
    case 'NOT_VACANCY':
      return (
        <>
          <View className="mb-2 flex items-center justify-center">
            <Text
              variant="sm"
              className="mx-8 mb-4 text-center text-lg text-gray-600"
            >
              Não existem mais vagas disponíveis para a sua cidade.
            </Text>
          </View>
        </>
      );
    case 'NOT_VACANCY_REGISTER':
      return (
        <>
          <View className="mb-2 flex items-center justify-center">
            <Text
              variant="sm"
              className="mx-8 mb-4 text-center text-lg text-gray-600"
            >
              A cidade de{' '}
              <Text className="text-lg font-semibold text-gray-600">
                {city.name}
              </Text>{' '}
              não foi contemplada com a segunda fase.
            </Text>
          </View>
        </>
      );
    case 'USER_ENROLLED':
      return (
        <>
          <View className="mb-2 flex items-center justify-center">
            <Text
              variant="sm"
              className="mx-8 mb-4 text-center text-lg text-gray-600"
            >
              Sua inscrição já foi realizada anteriormente.
            </Text>
            <Text
              variant="sm"
              className="mx-8 mb-2 text-center text-lg text-gray-600"
            >
              {parseInt(responseSecondPhase.position.toString(), 10) >
              parseInt(responseSecondPhase.total.toString(), 10) ? (
                <>
                  Só existem {responseSecondPhase.total} vagas disponíveis, você
                  está na{' '}
                  <Text className="text-lg font-semibold text-gray-600">
                    {parseInt(responseSecondPhase.position.toString(), 10) -
                      parseInt(responseSecondPhase.total.toString(), 10)}
                    ª suplência.
                  </Text>
                </>
              ) : (
                <>
                  De {responseSecondPhase.total} vagas disponíveis, você está na{' '}
                  <Text className="text-lg font-semibold text-gray-600">
                    {responseSecondPhase.position}ª posição.
                  </Text>
                </>
              )}
            </Text>
          </View>
        </>
      );
    case 'SUCCESS_SUPLENT':
      return (
        <>
          <View className="mb-2 flex items-center justify-center">
            <Text
              variant="sm"
              className="mx-8 mb-4 text-center text-lg text-gray-600"
            >
              Sua inscrição na segunda fase do pilote seguro foi realizada com
              sucesso. Você está na suplência.
            </Text>
            <Text
              variant="sm"
              className="mx-8 mb-2 text-center text-lg text-gray-600"
            >
              Só existem {responseSecondPhase.total} vagas disponíveis e você
              está na{' '}
              <Text className="text-lg font-semibold text-gray-600">
                {parseInt(responseSecondPhase.position.toString(), 10) -
                  parseInt(responseSecondPhase.total.toString(), 10)}
                ª suplência.
              </Text>
            </Text>
          </View>
        </>
      );
    case 'SUCCESS':
      return (
        <>
          <View className="mb-2 flex items-center justify-center">
            <Text
              variant="sm"
              className="mx-8 mb-4 text-center text-lg text-gray-600"
            >
              Sua inscrição na segunda fase do pilote seguro foi realizada com
              sucesso.
            </Text>
            <Text
              variant="sm"
              className="mx-8 mb-2 text-center text-lg text-gray-600"
            >
              Você foi contemplado com o{' '}
              <Text className="text-lg font-semibold text-gray-600">
                {responseSecondPhase.position}º lugar
              </Text>{' '}
              de {responseSecondPhase.total} vagas disponíveis.
            </Text>
          </View>
        </>
      );
  }
};

type Props = {
  responseSecondPhase: any;
  setOpenModal: any;
  setExamRequest: any;
  city: any;
};

export const ContentResposneSecondPhase = ({
  responseSecondPhase,
  setOpenModal,
  setExamRequest,
  city,
}: Props) => {
  const getTitle = () => {
    switch (responseSecondPhase.code) {
      case 'NOT_VACANCY':
        return 'Vagas esgotadas!';
      case 'NOT_VACANCY_REGISTER':
        return 'Inscrição indisponível!';
      case 'USER_ENROLLED':
        return 'Inscrição já realizada!';
      case 'SUCCESS_SUPLENT':
        return 'Inscrição realizada!';
      case 'SUCCESS':
        return 'Inscrição realizada!';
    }
  };

  return (
    <View className="absolute bottom-0 h-[60%] w-[100%] rounded-t-2xl bg-white p-4">
      <View className="my-auto">
        <Text variant="h3" className="mx-auto mb-4 font-bold text-blue-400">
          {getTitle()}
        </Text>

        <Content responseSecondPhase={responseSecondPhase} city={city} />

        <Footer />

        <Button
          testID="escolher-galeria-button"
          label="FECHAR"
          onPress={() => {
            setOpenModal(false);
            setExamRequest(false);
          }}
          variant="secondary"
        />
      </View>
    </View>
  );
};
