import { useEffect } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import VersionCheck from 'react-native-version-check';

export const useVersionCheck = () => {
  const openStore = () => {
    const iosUrl = 'itms-apps://apps.apple.com/app/id6472498349';
    const androidUrl =
      'market://details?id=br.com.piloteseguro.app.development';

    const url = Platform.OS === 'ios' ? iosUrl : androidUrl;

    Linking.openURL(url).catch((err) =>
      console.error('Erro ao abrir a loja::', err)
    );
  };

  useEffect(() => {
    const checkVersion = async () => {
      try {
        const currentVersion = DeviceInfo.getVersion();
        const latestVersion = await VersionCheck.getLatestVersion();

        if (latestVersion) {
          if (latestVersion.toString() !== currentVersion.toString()) {
            Alert.alert(
              'Atualização disponível!',
              'Atualize seu app para obter as últimas novidades!',
              [
                {
                  text: 'Cancelar',
                  style: 'cancel',
                },
                {
                  text: 'OK',
                  onPress: openStore,
                },
              ],
              { cancelable: false }
            );
          }
        }
      } catch (error) {}
    };

    checkVersion();
  }, []);
};
