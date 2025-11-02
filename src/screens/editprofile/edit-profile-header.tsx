import React from 'react';

import { Text, View } from '@/ui';
export function EditFormHeader() {
  return (
    <View className="mb-2">
      <Text variant="h3" className="mb-4 font-bold text-yellow-300">
        Alterar Dados!
      </Text>
      <Text variant="sm" className="text-gray-600">
        Altere seus dados nos formulários abaixo:
      </Text>
    </View>
  );
}
