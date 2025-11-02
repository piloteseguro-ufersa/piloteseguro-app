import React from 'react';

import { Text, View } from '@/ui';

type Props = {
  totalScore: number;
  totalResponses: number;
  apiModules: any;
};

export const ScoreBoard = ({
  totalScore,
  totalResponses,
  apiModules,
}: Props) => {
  return (
    <View className="mb-2 flex h-28 w-full flex-col rounded-2xl bg-white p-4">
      <Text className="mb-2 font-bold">Testes e Pontos</Text>
      <View className="flex flex-row justify-between">
        <Text className="text-sm text-gray-600">Questões respondidas</Text>
        <View className="w-[70px]">
          <Text className="mx-auto text-sm font-semibold text-blue-400">
            {`${totalResponses} de ${apiModules.modules.length * 5}`}
          </Text>
        </View>
      </View>
      <View className="flex flex-row justify-between">
        <Text className="text-sm text-gray-600">Pontuação</Text>
        <View className="w-[70px]">
          <Text className="mx-auto text-sm font-semibold text-blue-400">
            {`${totalScore / 10} %`}
          </Text>
        </View>
      </View>
      {/**
      <View className="flex flex-row justify-between">
        <Text className="text-sm text-gray-600">Total</Text>
        <View className="w-[70px] rounded-2xl border border-blue-400 bg-blue-400">
          <Text className="mx-auto text-sm font-semibold text-white">
            {`${Math.trunc(
              (totalResponses / (apiModules.modules.length * 5)) * 100
            )}%`}
          </Text>
        </View>
      </View>
       */}
    </View>
  );
};
