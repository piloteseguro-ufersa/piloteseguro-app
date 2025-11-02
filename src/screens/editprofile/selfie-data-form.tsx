/* eslint-disable max-lines-per-function */
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform } from 'react-native';
import { launchCamera } from 'react-native-image-picker';

import { addASelfie } from '@/api/users';
import type { User } from '@/core/auth/utils';
import { getToken, setToken } from '@/core/auth/utils';
import { Button, Image, Text, TouchableOpacity, View } from '@/ui';
import Check from '@/ui/icons/check';
import CloseColapse from '@/ui/icons/close-colapse';
import NotCheck from '@/ui/icons/not-check';
import OpenColapse from '@/ui/icons/open-colapse';

export type EditFormProps = {
  user: User;
  accordion: any;
  setAccordion: any;
};

export function SelfieDataForm({
  user,
  accordion,
  setAccordion,
}: EditFormProps) {
  const [imageSelfie, setImageSelfie] = useState<any>(null);
  const [openColpase, setOpenColapse] = useState(true);
  const { mutate: addSelfiePhoto, isLoading } = addASelfie();
  const [loadingImage, setLoadingImage] = useState(false);

  const saveSelfieDb = async (img: any) => {
    const formData: any = new FormData();
    formData.append('profile_image', {
      name: img.fileName,
      type: img.type,
      uri: Platform.OS === 'ios' ? img.uri.replace('file://', '') : img.uri,
    });

    addSelfiePhoto(formData, {
      onSuccess: (response: any) => {
        setImageSelfie(response.url);
        const token = getToken();
        token.user = {
          ...token.user,
          avatar: response.url,
        };
        setToken(token);
      },
    });
  };

  const takeSelfie = async () => {
    setImageSelfie(null);
    const result: any = await launchCamera({ mediaType: 'photo' });
    saveSelfieDb(result.assets[0]);
  };

  useEffect(() => {
    if (user.avatar) {
      setImageSelfie(user.avatar);
    }
  }, [user.avatar]);

  const submit = () => {
    setOpenColapse(false);
    setAccordion('0');
  };

  return (
    <View className="mb-8 border-b border-gray-300 pb-4">
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {
          if (accordion === '4') {
            setAccordion('0');
          } else {
            setAccordion('4');
          }
          setOpenColapse(!openColpase);
        }}
      >
        <View className="flex flex-row items-center justify-between">
          <View className="flex flex-row items-center justify-center">
            {imageSelfie ? <Check /> : <NotCheck />}
            <Text variant="xl" className="ml-4 font-semibold">
              FOTO DE PERFIL
            </Text>
          </View>
          <View className="w-22 h-22 flex items-center justify-center">
            {!openColpase ? <OpenColapse /> : <CloseColapse />}
          </View>
        </View>
      </TouchableOpacity>

      {accordion === '4' ? (
        <View className="my-8">
          <Button
            testID="login-button"
            label="TIRAR SELFIE"
            onPress={takeSelfie}
            loading={isLoading}
            variant="secondary"
          />
          {imageSelfie ? (
            <View className="mx-auto my-4 h-[300px] w-[250px]">
              <Image
                cachePolicy="none"
                className="h-72 w-full object-cover "
                source={{
                  uri: imageSelfie,
                }}
                onLoadStart={() => setLoadingImage(true)}
                onLoadEnd={() => setLoadingImage(false)}
              />
              {loadingImage && (
                <Text className="mx-auto mt-1 text-gray-500">
                  Carregando <ActivityIndicator size="small" />{' '}
                </Text>
              )}
            </View>
          ) : null}
          <Button
            disabled={!imageSelfie || isLoading || loadingImage}
            testID="login-button"
            label="CONTINUAR"
            onPress={submit}
            variant="secondary"
          />
        </View>
      ) : null}
    </View>
  );
}
