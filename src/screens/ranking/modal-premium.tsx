import React from 'react';
import { Modal } from 'react-native';

import { useUserPremioSeason } from '@/api/users';
import { Button, Link, Text, View } from '@/ui';
import { QrCode } from '@/ui/core/qrcode';

export const ModalPremium = ({ openModal, setOpenModal }: any) => {
  const { data: userPremioData, isLoading: isLoadingUserPremio } =
    useUserPremioSeason();

  if (isLoadingUserPremio) {
    return <View />;
  }

  return (
    <Modal animationType="slide" visible={openModal}>
      <View className="flex-1 items-center justify-center">
        <View className="mx-4">
          <Text className="mb-2 text-center text-lg text-gray-600">
            Ao realizar o curso Pilote Seguro, você pode ganhar prêmios !
          </Text>
          <Text className="mb-2 text-center text-sm text-gray-600">
            Para ganha-los, você precisa estar bem posicionado no ranking e
            dentro das vagas descritas no edital.
          </Text>
          <Text className="mb-2 text-center text-sm text-gray-600">
            Caso tenha sido selecionado, um qrcode aparecerá abaixo, apresente-o
            nas blitz para ganhar seu capacete.
          </Text>
        </View>
        {userPremioData ? (
          <View>
            <View className="my-8">
              <QrCode />
            </View>
            <View className="mx-auto w-full">
              <Button
                testID="login-button"
                label="IREI RECEBER"
                onPress={() => setOpenModal(true)}
                variant="newc"
              />
            </View>
          </View>
        ) : null}
        <Link
          className="mx-auto mb-8 font-semibold text-blue-900"
          text="Voltar"
          onPress={() => {
            setOpenModal(false);
          }}
        />
      </View>
    </Modal>
  );
};
