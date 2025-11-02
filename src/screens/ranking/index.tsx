/* eslint-disable max-lines-per-function */
/* eslint-disable unused-imports/no-unused-vars */
import { useIsFocused } from '@react-navigation/native';
import React, { useLayoutEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';

import { useUserScoreCityState } from '@/api';
import { getToken } from '@/core/auth/utils';
import {
  FocusAwareStatusBar,
  Link,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from '@/ui';

import { ModalPremium } from './modal-premium';

const RankingScreen = ({ route }: any) => {
  const { user } = getToken();
  const isFocused = useIsFocused();
  const [type, setType] = useState('regional');
  const [openModal, setOpenModal] = useState(false);
  const [variables, setVariables] = useState({
    city: user.city.id,
    state: 'null',
  });

  const {
    data: allUserScore,
    isLoading,
    refetch,
  } = useUserScoreCityState({
    variables,
  });

  useLayoutEffect(() => {
    refetch();
  }, [isFocused, refetch, variables]);

  const eligibleCityIds = [
    '2408102',
    '2408003',
    '2402006',
    '2411205',
    '2408904',
    '2403103',
    '2410405',
    '2410108',
  ];

  return (
    <>
      <FocusAwareStatusBar />

      <ModalPremium openModal={openModal} setOpenModal={setOpenModal} />

      <ScrollView className="flex-1 bg-white">
        <View className="mb-4 flex flex-col bg-[#FECE48] px-2 pt-16 pb-8">
          <View className="mb-2 flex flex-col bg-[#FECE48] px-2 pb-2">
            <Text variant="lg" className="mx-auto mb-2 font-bold">
              Ranking
            </Text>
          </View>
          <View className="itens-center mb-2 flex flex-row justify-between rounded-3xl border-white bg-white p-2 px-8">
            <TouchableOpacity
              className="rounded-sm bg-white p-2"
              onPress={() => {
                setType('regional');
                setVariables({
                  city: user.city.id,
                  state: 'null',
                });
              }}
            >
              <Text
                className={`text-[16px] ${
                  type === 'regional' ? 'text-blue-400' : 'text-gray-400'
                }`}
              >
                Local
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="rounded-sm bg-white p-2"
              onPress={() => {
                setType('nacional');
                setVariables({
                  city: 'null',
                  state: user.city.state.id,
                });
              }}
            >
              <Text
                className={`text-[16px] ${
                  type === 'nacional' ? 'text-blue-400' : 'text-gray-400'
                }`}
              >
                Regional
              </Text>
            </TouchableOpacity>
          </View>

          {eligibleCityIds.includes(user.city.id.toString()) ? (
            <Link
              onPress={() => setOpenModal(true)}
              text="Premios"
              className="mx-auto text-sm text-gray-600"
            />
          ) : null}
        </View>

        <View className="mx-2  rounded-xl border border-gray-100 bg-white p-4 shadow-lg">
          {isLoading ? (
            <ActivityIndicator size="small" className="self-center" />
          ) : (
            <View className="mb-16">
              {allUserScore &&
                allUserScore.length > 0 &&
                allUserScore.map((item: any, index: number) => (
                  <View
                    key={item.id}
                    className="mb-2 flex flex-row justify-between"
                  >
                    <View className="flex flex-col">
                      <Text className="font-semibold text-blue-400">
                        {`${index + 1}º  `} {item.userName}
                      </Text>
                      <Text className="ml-[4vh] text-xs font-semibold text-gray-300">
                        {`${
                          type === 'regional'
                            ? user.city.name
                            : user.city.state.name
                        }`}
                      </Text>
                    </View>
                    <Text className="font-semibold text-gray-400">
                      {item.totalScore}
                    </Text>
                  </View>
                ))}
            </View>
          )}
          {!allUserScore && (
            <Text className="mx-auto text-gray-500">
              Nenhum resultado encontrado !
            </Text>
          )}
        </View>
      </ScrollView>
    </>
  );
};

export default RankingScreen;
