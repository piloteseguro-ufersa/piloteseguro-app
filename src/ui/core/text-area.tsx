import { styled } from 'nativewind';
import React from 'react';
import { TextInput as NTextInput } from 'react-native';

import { View } from './view';

type Props = {
  text: string;
  setText: (text: string) => void;
};

const STextInput = styled(NTextInput);

export const TextArea = ({ text, setText }: Props) => {
  return (
    <View>
      <STextInput
        className={`mt-2 h-28 rounded-xl border border-gray-300 p-3 text-[16px] text-gray-400 shadow-2xl`}
        placeholder="Digite aqui..."
        value={text}
        onChangeText={setText}
        multiline={true} // Permite múltiplas linhas
        numberOfLines={4} // Número inicial de linhas visíveis
        textAlignVertical="top" // Alinha o texto no topo
        autoCapitalize="none"
      />
    </View>
  );
};
