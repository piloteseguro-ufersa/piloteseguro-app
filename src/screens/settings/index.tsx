/* eslint-disable max-lines-per-function */
import { Env } from '@env';
import * as React from 'react';
import { Modal } from 'react-native';
import { Linking } from 'react-native';

import { useDeleteUser } from '@/api/users';
import { useAuth } from '@/core';
import { translate } from '@/core';
import { getToken } from '@/core/auth/utils';
import { Button, FocusAwareStatusBar, ScrollView, Text, View } from '@/ui';

import { Item } from './item';
import { ItemsContainer } from './items-container';

export const Settings = () => {
  const signOut = useAuth.use.signOut();
  const [openModal, setOpenModal] = React.useState(false);
  const { mutate: deleteuser } = useDeleteUser();

  return (
    <>
      <FocusAwareStatusBar />

      <Modal animationType="slide" transparent visible={openModal}>
        <View
          className="absolute 
        bottom-0 
        flex h-[100%] 
        w-full 
        items-center 
        justify-center 
        rounded-xl
        bg-gray-900/75
        shadow-2xl
        "
        >
          <View className="absolute bottom-0 h-[50%] w-[100%] rounded-t-2xl bg-white p-4">
            <View className="my-auto">
              <Text
                variant="h3"
                className="mx-auto mb-4 font-bold text-yellow-500"
              >
                Excluir usuário!
              </Text>
              <Text variant="sm" className="mb-4 text-center text-gray-600">
                Esta operação excluirá da base de dados todas as informações
                relacionadas ao seu usuário, incluindo progresso, pontuação,
                dentre outros.
              </Text>
              <Text
                variant="sm"
                className="mb-4 text-center font-semibold text-gray-600"
              >
                Esta operação não poderá ser desfeita!
              </Text>
              <Button
                testID="escolher-galeria-button"
                label="EXCLUIR AGORA"
                onPress={() => {
                  deleteuser();
                  signOut();
                }}
                variant="secondary"
              />
              <Button
                testID="escolher-galeria-button"
                label="VOLTAR"
                onPress={() => setOpenModal(false)}
                variant="outline"
              />
            </View>
          </View>
        </View>
      </Modal>

      <ScrollView>
        <View className="flex-1 px-4 pt-16 ">
          <Text variant="lg" className="font-bold">
            {translate('settings.title')}
          </Text>
          <Text className="text-gray-500">{getToken().user.email}</Text>

          <ItemsContainer title="settings.about">
            <Item text="settings.app_name" value={Env.NAME} />
            <Item text="settings.version" value={Env.VERSION} />
          </ItemsContainer>

          <ItemsContainer title="settings.info">
            <Item
              text="settings.edital"
              onPress={() => {
                const url = 'https://piloteseguro.com.br/edital';
                Linking.openURL(url).catch((err) =>
                  console.error('Erro ao abrir o URL:', err)
                );
              }}
            />
            <Item
              text="settings.faq"
              onPress={() => {
                const url = 'https://piloteseguro.com.br/faq';
                Linking.openURL(url).catch((err) =>
                  console.error('Erro ao abrir o URL:', err)
                );
              }}
            />
          </ItemsContainer>

          <View className="my-4">
            <ItemsContainer>
              <Item
                className="text-red-800"
                text="settings.delete_user"
                onPress={() => {
                  setOpenModal(true);
                }}
              />
            </ItemsContainer>
          </View>

          <View>
            <ItemsContainer>
              <Item text="settings.logout" onPress={signOut} />
            </ItemsContainer>
          </View>
        </View>
      </ScrollView>
    </>
  );
};
