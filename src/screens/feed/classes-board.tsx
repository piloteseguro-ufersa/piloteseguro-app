import React from 'react';

import { Text, View } from '@/ui';

type Props = {
  checkedTopics: number;
  apiModules: any;
  totalResponses: number;
  totalTopics: any;
};

export const ClassesBoard = ({
  checkedTopics,
  apiModules,
  totalResponses,
  totalTopics,
}: Props) => {
  const getConcludeModules = () => {
    if (totalResponses === 5) {
      return 1;
    } else if (totalResponses === 10) {
      return 2;
    } else if (totalResponses === 15) {
      return 3;
    } else if (totalResponses === 20) {
      return 4;
    } else if (totalResponses === 25) {
      return 5;
    } else {
      return 0;
    }
  };

  return (
    <View className="mb-2 flex h-28 w-full flex-col rounded-2xl bg-white p-4">
      <Text className="mb-2 font-bold">Aulas</Text>
      <View className="flex flex-row justify-between">
        <Text className="text-sm text-gray-600">Aulas assistidas</Text>
        <View className="w-[70px]">
          <Text className="mx-auto text-sm font-semibold text-blue-400">
            {`${checkedTopics} de ${totalTopics ? totalTopics.length : 0}`}
          </Text>
        </View>
      </View>
      <View className="flex flex-row justify-between">
        <Text className="text-sm text-gray-600">Módulos concluídos</Text>
        <View className="w-[70px]">
          <Text className="mx-auto text-sm font-semibold text-blue-400">
            {`${getConcludeModules()} de ${apiModules.modules.length}`}
          </Text>
        </View>
      </View>
      {/** 
      <View className="flex flex-row justify-between">
        <Text className="text-sm text-gray-600">Total de aulas assistidas</Text>
        <View className="w-[70px] rounded-2xl border border-blue-400 bg-blue-400">
          <Text className="mx-auto text-sm font-semibold text-white">
            {`${Math.trunc(
              (checkedTopics / (apiModules.modules.length * 3)) * 100
            )}%`}
          </Text>
        </View>
      </View>
      */}
    </View>
  );
};
