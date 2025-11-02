import React from 'react';

import { Text, TouchableOpacity, View } from '@/ui';
import { TextArea } from '@/ui/core/text-area';

type Props = {
  text: string;
  setText: any;
  sendFunc: any;
  isCanceled: boolean;
  cancelFunc?: any;
};
export function InputPost({
  text,
  setText,
  sendFunc,
  isCanceled,
  cancelFunc,
}: Props) {
  return (
    <View className="mt-2">
      <TextArea text={text} setText={setText} />
      <View className="mt-1 flex w-full flex-row justify-end">
        <TouchableOpacity onPress={sendFunc}>
          <Text className="mx-2 text-base text-sky-700">Enviar</Text>
        </TouchableOpacity>
        {isCanceled ? (
          <TouchableOpacity onPress={cancelFunc}>
            <Text className="mx-2 text-base text-red-700">Cancelar</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}
