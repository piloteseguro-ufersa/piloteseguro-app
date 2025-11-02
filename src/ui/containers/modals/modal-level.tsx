import React from 'react';
import { Modal } from 'react-native';

import { Button, ImageBackground, View } from '@/ui';
import NewLevelIcon from '@/ui/icons/new-level';

export const ModalLevel = ({ openModal, setOpenModal, func }: any) => {
  return (
    <Modal animationType="slide" visible={openModal}>
      <ImageBackground
        source={require('../../../../assets/bg-modal-level.png')}
        className="h-full w-full flex-1"
        resizeMode="cover"
      >
        <View className="flex-1 items-center justify-center">
          <NewLevelIcon />
          <Button
            className="mt-16 flex items-center justify-center rounded-xl bg-yellow-500 p-2"
            testID="escolher-galeria-button"
            label="CONTINUAR"
            onPress={() => {
              setOpenModal(false);
              func();
            }}
            variant="secondary"
          />
        </View>
      </ImageBackground>
    </Modal>
  );
};
