/* eslint-disable react-native/no-inline-styles */
/* eslint-disable max-lines-per-function */

import React, { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { Modal } from 'react-native';
import { ActivityIndicator } from 'react-native';
import DocumentPicker, { types } from 'react-native-document-picker';
import { launchCamera } from 'react-native-image-picker';
import Pdf from 'react-native-pdf';

import { addAdressProof, addCnh } from '@/api/users';
import type { User } from '@/core/auth/utils';
import { getToken, setToken } from '@/core/auth/utils';
import { Button, Image, ScrollView, Text, TouchableOpacity, View } from '@/ui';
import Check from '@/ui/icons/check';
import CloseColapse from '@/ui/icons/close-colapse';
import Docs from '@/ui/icons/docs';
import DocsResidence from '@/ui/icons/docs-residence';
import NotCheck from '@/ui/icons/not-check';
import OpenColapse from '@/ui/icons/open-colapse';
export type EditFormProps = {
  user: User;
  accordion: any;
  setAccordion: any;
};

export function DocsDataForm({ user, accordion, setAccordion }: EditFormProps) {
  const [imageCnh, setImageCnh] = useState<any>(null);
  const [imageResidence, setImageResidence] = useState<any>(null);
  const [allDocsCheck, setAllDocsCheck] = useState(false);
  const [openModalCnh, setOpenModalCnh] = useState(false);
  const [openColpase, setOpenColapse] = useState(false);
  const [openModalResidence, setOpenModalResidence] = useState(false);
  const [openPhotoBygallary, setOpenPhoroByGallary] = useState(false);
  const [openPhotoBycamare, setOpenPhoroBycamera] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);

  const { mutate: addCnhUser, isLoading: loadingCnh } = addCnh();
  const { mutate: addAdressProofUser, isLoading: loadingAdressProof } =
    addAdressProof();

  useEffect(() => {
    if (user.imageCnh) {
      setImageCnh(user.imageCnh);
    }
    if (user.imageResidence) {
      setImageResidence(user.imageResidence);
    }
    if (user.imageCnh && user.imageResidence) {
      setAllDocsCheck(true);
    }
  }, [user.imageCnh, user.imageResidence]);

  const saveCnhDb = async (img: any) => {
    const formData: any = new FormData();
    formData.append('cnh_image', {
      name: img.fileName,
      type: img.type,
      uri: Platform.OS === 'ios' ? img.uri.replace('file://', '') : img.uri,
    });

    addCnhUser(formData, {
      onSuccess: (response: any) => {
        setImageCnh(response.url);
        const token = getToken();
        token.user = {
          ...token.user,
          imageCnh: response.url,
        };
        setToken(token);
      },
    });
  };

  const saveCnhDbDocument = async (img: any) => {
    const formData: any = new FormData();
    formData.append('cnh_image', {
      name: img.name,
      type: img.type,
      uri: Platform.OS === 'ios' ? img.uri.replace('file://', '') : img.uri,
    });

    addCnhUser(formData, {
      onSuccess: (response: any) => {
        console.log('Response=>', response);
        setImageCnh(response.url);
        const token = getToken();
        token.user = {
          ...token.user,
          imageCnh: response.url,
        };
        setToken(token);
      },
    });
  };

  /*const chooseCnhGalery = async () => {
    const result: any = await launchImageLibrary({ mediaType: 'photo' });
    setOpenPhoroByGallary(true);
    setOpenPhoroBycamera(false);
    setImageCnh(null);
    saveCnhDb(result.assets[0]);
  };*/

  const chooseCnhDocument = async () => {
    const response = await DocumentPicker.pick({
      presentationStyle: 'fullScreen',
      type: [types.pdf, types.images],
    });
    console.log('Data from picker=>', response);
    setOpenPhoroByGallary(true);
    setOpenPhoroBycamera(false);
    setImageCnh(null);
    saveCnhDbDocument(response[0]);
  };

  const takePhotoCnh = async () => {
    const result: any = await launchCamera({ mediaType: 'photo' });
    setOpenPhoroByGallary(false);
    setOpenPhoroBycamera(true);
    setImageCnh(null);
    saveCnhDb(result.assets[0]);
  };

  const saveAdressProofDB = async (img: any) => {
    const formData: any = new FormData();
    formData.append('address_proof', {
      name: img.fileName,
      type: img.type,
      uri: Platform.OS === 'ios' ? img.uri.replace('file://', '') : img.uri,
    });

    addAdressProofUser(formData, {
      onSuccess: (response: any) => {
        setImageResidence(response.url);
        const token = getToken();
        token.user = {
          ...token.user,
          imageResidence: response.url,
        };
        setToken(token);
      },
    });
  };

  const saveAdressProofDBDocument = async (img: any) => {
    const formData: any = new FormData();
    formData.append('address_proof', {
      name: img.name,
      type: img.type,
      uri: Platform.OS === 'ios' ? img.uri.replace('file://', '') : img.uri,
    });

    addAdressProofUser(formData, {
      onSuccess: (response: any) => {
        setImageResidence(response.url);
        const token = getToken();
        token.user = {
          ...token.user,
          imageResidence: response.url,
        };
        setToken(token);
      },
    });
  };

  const chooseResidenceDocument = async () => {
    const response = await DocumentPicker.pick({
      presentationStyle: 'fullScreen',
      type: [types.pdf, types.images],
    });
    console.log('Data from picker=>', response);
    setOpenPhoroByGallary(true);
    setOpenPhoroBycamera(false);
    setImageResidence(null);
    saveAdressProofDBDocument(response[0]);
  };

  /*const chooseResidenceGalery = async () => {
    const result: any = await launchImageLibrary({ mediaType: 'photo' });
    setOpenPhoroByGallary(true);
    setOpenPhoroBycamera(false);
    setImageResidence(null);
    saveAdressProofDB(result.assets[0]);
  };*/

  const takePhotoResidence = async () => {
    const result: any = await launchCamera({ mediaType: 'photo' });
    setOpenPhoroByGallary(false);
    setOpenPhoroBycamera(true);
    setImageResidence(null);
    saveAdressProofDB(result.assets[0]);
  };

  const submit = async () => {
    setOpenColapse(false);
    if (imageCnh && imageResidence) setAllDocsCheck(true);
    setAccordion('4');
  };

  return (
    <>
      <Modal visible={openModalCnh}>
        <ScrollView className="mt-16 p-4">
          <Text className="mx-auto mb-4 font-semibold text-blue-900">
            Escolha como anexar o documento
          </Text>
          <Button
            testID="escolher-galeria-button"
            label="TIRAR FOTO DO DOCUMENTO"
            onPress={takePhotoCnh}
            variant="secondary"
            loading={loadingCnh && openPhotoBycamare}
          />
          <Text className="my-4 mx-auto">OU</Text>
          <Button
            testID="escolher-galeria-button"
            label="ESCOLHER ARQUIVO"
            onPress={chooseCnhDocument}
            variant="secondary"
            loading={loadingCnh && openPhotoBygallary}
          />
          {imageCnh &&
          ['jpeg', 'jpg', 'png', 'gif', 'bmp'].includes(
            imageCnh.split(/[#?]/)[0].split('.').pop().trim()
          ) ? (
            <View className="mx-auto mt-8 h-[300px] w-[250px]">
              <Image
                cachePolicy="none"
                className="h-72 w-full object-cover "
                source={{
                  uri: imageCnh,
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
          ) : (
            <View className="mx-auto mt-8 h-[350px] w-[350px]">
              {imageCnh && (
                <Pdf
                  trustAllCerts={false}
                  source={{ uri: imageCnh, cache: false }}
                  onLoadComplete={(numberOfPages) => {
                    console.log(`Number of pages: ${numberOfPages}`);
                  }}
                  onPageChanged={(page) => {
                    console.log(`Current page: ${page}`);
                  }}
                  onError={(error) => {
                    console.log(error);
                  }}
                  onPressLink={(uri) => {
                    console.log(`Link pressed: ${uri}`);
                  }}
                  style={{
                    flex: 1,
                    width: 350,
                    height: 350,
                  }}
                />
              )}
            </View>
          )}
          <View className="mb-20 mt-4">
            <Button
              testID="escolher-galeria-button"
              label="CONTINUAR"
              onPress={() => setOpenModalCnh(false)}
              variant="outline"
            />
          </View>
        </ScrollView>
      </Modal>

      <Modal visible={openModalResidence}>
        <ScrollView className="mt-16 p-4">
          <Text className="mx-auto mb-4 font-semibold text-blue-900">
            Escolha como anexar o documento
          </Text>
          <Button
            testID="escolher-galeria-button"
            label="TIRAR FOTO DO DOCUMENTO"
            onPress={takePhotoResidence}
            variant="secondary"
            loading={loadingAdressProof && openPhotoBycamare}
          />
          <Text className="my-4 mx-auto">OU</Text>
          <Button
            testID="escolher-galeria-button"
            label="ESCOLHER ARQUIVO"
            onPress={chooseResidenceDocument}
            variant="secondary"
            loading={loadingAdressProof && openPhotoBygallary}
          />
          {imageResidence &&
          ['jpeg', 'jpg', 'png', 'gif', 'bmp'].includes(
            imageResidence.split(/[#?]/)[0].split('.').pop().trim()
          ) ? (
            <View className="mx-auto mt-8 h-[300px] w-[250px]">
              <Image
                cachePolicy="none"
                className="h-72 w-full object-cover "
                source={{
                  uri: imageResidence,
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
          ) : (
            <View className="mx-auto mt-8 h-[350px] w-[350px]">
              {imageResidence && (
                <Pdf
                  trustAllCerts={false}
                  source={{ uri: imageResidence, cache: false }}
                  onLoadComplete={(numberOfPages) => {
                    console.log(`Number of pages: ${numberOfPages}`);
                  }}
                  onPageChanged={(page) => {
                    console.log(`Current page: ${page}`);
                  }}
                  onError={(error) => {
                    console.log(error);
                  }}
                  onPressLink={(uri) => {
                    console.log(`Link pressed: ${uri}`);
                  }}
                  style={{
                    flex: 1,
                    width: 350,
                    height: 350,
                  }}
                />
              )}
            </View>
          )}
          <View className="mb-20 mt-4">
            <Button
              testID="escolher-galeria-button"
              label="CONTINUAR"
              onPress={() => setOpenModalResidence(false)}
              variant="outline"
            />
          </View>
        </ScrollView>
      </Modal>

      <View className="my-4">
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {
            if (accordion === '3') {
              setAccordion('0');
            } else {
              setAccordion('3');
            }
            setOpenColapse(!openColpase);
          }}
        >
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center justify-center">
              {allDocsCheck ? <Check /> : <NotCheck />}
              <Text variant="xl" className="ml-4 font-semibold">
                DOCUMENTOS
              </Text>
            </View>
            <View className="w-22 h-22 flex items-center justify-center">
              {openColpase ? <OpenColapse /> : <CloseColapse />}
            </View>
          </View>
        </TouchableOpacity>

        {accordion === '3' ? (
          <View className="my-8">
            <View className="mb-4">
              <TouchableOpacity onPress={() => setOpenModalCnh(true)}>
                <View className="flex flex-row rounded-xl border border-gray-400 p-2">
                  <View>
                    <Docs />
                  </View>
                  <View className="ml-1 flex flex-col">
                    <Text className="font-semibold">CNH</Text>
                    <Text variant="sm" className="text-gray-400">
                      Carteira Nacional de Habilitação
                    </Text>
                  </View>
                  <View className="mx-auto flex items-end justify-center pl-12">
                    {imageCnh ? <Check /> : <NotCheck />}
                  </View>
                </View>
              </TouchableOpacity>
            </View>

            <View className="mb-2">
              <TouchableOpacity onPress={() => setOpenModalResidence(true)}>
                <View className="flex flex-row rounded-xl border border-gray-400 p-2">
                  <View>
                    <DocsResidence />
                  </View>
                  <View className="ml-1 flex flex-col">
                    <Text className="font-semibold">
                      COMPROVANTE DE RESIDÊNCIA
                    </Text>
                    <Text variant="sm" className="text-gray-400">
                      Conta de água, luz, telefone
                    </Text>
                  </View>
                  <View className="mx-auto flex items-end justify-center pl-4">
                    {imageResidence ? <Check /> : <NotCheck />}
                  </View>
                </View>
              </TouchableOpacity>
            </View>
            <Button
              testID="login-button"
              label="CONTINUAR"
              onPress={submit}
              variant="secondary"
            />
          </View>
        ) : null}
      </View>
    </>
  );
}
