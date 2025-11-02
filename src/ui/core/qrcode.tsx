import 'text-encoding-polyfill';

import React from 'react';
import QRCode from 'react-native-qrcode-svg';

import { View } from './view';

export function QrCode() {
  return (
    <View>
      <QRCode
        value="https://piloteseguro.ufersa.edu.br/usuario-valido"
        size={200}
      />
    </View>
  );
}
