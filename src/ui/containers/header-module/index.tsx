/* eslint-disable max-lines-per-function */
import { useIsFocused, useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { Avatar } from 'react-native-elements';

import { useRankingPositionLocally, useRankingPositionRegion } from '@/api';
import { useCourses } from '@/api/course';
import { useActiveSeason, useUserScoreList } from '@/api/users';
import { getToken } from '@/core/auth/utils';
import { Text, TouchableOpacity, View } from '@/ui/core';
import LocalPositionIcon from '@/ui/icons/local-position-icon';
import ProfileIcon from '@/ui/icons/profile-icon';
import RegionalPositionIcon from '@/ui/icons/regional-position-icon';
import SolarStars from '@/ui/icons/stars';
export function HeaderMudule() {
  const { user } = getToken();
  const isFocused = useIsFocused();
  const { navigate } = useNavigation();

  const { data: rankingLocally, refetch: refetchLocalRanking } =
    useRankingPositionLocally();

  const { data: rankingRegion, refetch: refetchRegionalRanking } =
    useRankingPositionRegion();

  // buscando os cursos cadastrados
  const { data: data1 } = useCourses();
  // filtrando o curso ativo
  let activeCourse: any = data1?.courses.find((c: any) => c.active === true);

  const { data: activeSeason } = useActiveSeason({
    variables: {
      id: activeCourse?.id,
    },
  });

  const { data: allUserScore, refetch: refetchUserScore } = useUserScoreList({
    variables: { id: activeSeason?.id },
  });

  const getTotalScoresByUser = (scores: any) => {
    if (scores)
      return scores.reduce(
        (total: any, score: any) => total + score.scoreType.score,
        0
      );

    return 0;
  };

  // renderizar a screen sempre que ela for focada - importante para atualizar o nome, estado e cidade do usuário
  useEffect(() => {
    refetchUserScore();
    refetchLocalRanking();
    refetchRegionalRanking();
  }, [
    allUserScore,
    isFocused,
    refetchLocalRanking,
    refetchRegionalRanking,
    refetchUserScore,
  ]);

  return (
    <View className="flex h-full w-full justify-center">
      <TouchableOpacity onPress={() => navigate('Profile')}>
        <View className="flex flex-row justify-between">
          <View className="flex flex-row gap-4">
            <View className="flex flex-col justify-center rounded-full">
              {user.avatar ? (
                <Avatar rounded size="medium" source={{ uri: user.avatar }} />
              ) : (
                <ProfileIcon
                  style={{ transform: [{ scale: 1 }] }}
                  width={50}
                  height={50}
                />
              )}
            </View>
            <View className="flex flex-col justify-center">
              <Text className="font-semibold text-gray-900">
                {user.name ? user.name.split(' ')[0] : ''}
              </Text>
              <Text className="text-xs font-semibold text-gray-600">
                {user.city ? user.city.name : ''}
                {user.city ? ', ' + user.city.state.abbreviation : ''}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
      <View className="my-2 flex flex-col rounded-xl bg-white/80">
        <View className="flex w-full flex-row justify-between py-2 px-4">
          <View className="flex flex-row items-center justify-center">
            <View className="">
              <SolarStars />
            </View>
            <Text variant="xs" className="ml-2 text-gray-400">
              PONTOS
            </Text>
          </View>
          <View className="items-center justify-center">
            <Text className="text-2xl font-bold text-red-500">
              {allUserScore ? getTotalScoresByUser(allUserScore.scores) : '0'}
            </Text>
          </View>
        </View>

        <View className="mb-2 flex w-full flex-row justify-between px-1">
          <View className="mr-[0.5] flex w-1/2 flex-row items-center justify-center rounded-xl border border-sky-500 px-1">
            <View className="mr-2">
              <LocalPositionIcon />
            </View>
            <Text variant="xs" className="text-sky-500">
              Posição Local
            </Text>
            <Text className="ml-1 text-sm font-semibold">
              {rankingLocally ? `${rankingLocally.cityRanking}º` : '-'}
            </Text>
          </View>
          <View className="ml-[0.5] flex w-1/2 flex-row items-center justify-center rounded-xl border border-sky-500 px-1">
            <View className="mr-2">
              <RegionalPositionIcon />
            </View>
            <Text variant="xs" className="text-sky-500">
              Posição Regional
            </Text>
            <Text className="ml-1 text-sm font-semibold">
              {rankingRegion ? `${rankingRegion.stateRanking}º` : '-'}
            </Text>
          </View>
        </View>
        {/* <View className="ml-1 flex w-[50%] flex-row justify-center rounded-xl p-1">
          <View className="flex w-[40%] items-center justify-center pl-4">
            <Medal />
          </View>
          <View className="flex w-[60%] flex-col items-center justify-center">
            <Text variant="h3" className="ml-2 font-extrabold text-[#3B88C3]">
              {allUserScore ? getTotalScoresByUser(allUserScore.scores) : '0'}
            </Text>
            <Text variant="xs" className="text-gray-400">
              Pontos
            </Text>
          </View>
        </View> */}
      </View>
    </View>
  );
}
