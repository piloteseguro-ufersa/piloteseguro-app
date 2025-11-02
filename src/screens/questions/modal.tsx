/* eslint-disable unused-imports/no-unused-vars */
import React from 'react';
import { Modal } from 'react-native';

import { Button, Text, View } from '@/ui';
export const ModalAnswer = ({ openModal, setOpenModal, info, func }: any) => {
  return (
    <Modal animationType="slide" transparent visible={openModal}>
      <View
        className="absolute 
        bottom-0 
        flex h-[25%] 
        w-full 
        items-center 
        justify-center 
        rounded-xl 
        border-gray-400 
        bg-white 
        p-4
        shadow-2xl
        "
      >
        <View className="mb-4 flex w-full items-center justify-center border-b-[0.5px] border-gray-500 pb-2">
          {info === 'success' && (
            <>
              <Text variant="h3" className="mb-1 font-semibold text-blue-400">
                Resposta Correta!
              </Text>
              <Text className="mx-4 text-center text-sm text-gray-500">
                Você ganhou <Text className="font-bold text-gray-500">10</Text>{' '}
                pontos
              </Text>
            </>
          )}
          {info === 'error' && (
            <>
              <Text variant="h3" className="mb-1 font-semibold text-blue-400">
                Resposta Incorreta!
              </Text>
              <Text className="mx-4 text-center text-sm text-gray-500">
                Você ganhou <Text className="font-bold text-gray-500">0</Text>{' '}
                pontos
              </Text>
            </>
          )}
        </View>
        <Button
          className="flex w-full items-center justify-center rounded-xl bg-yellow-500 p-2"
          testID="escolher-galeria-button"
          label="Continuar"
          onPress={() => {
            func();
          }}
          variant="secondary"
        />
      </View>
    </Modal>
  );
};
