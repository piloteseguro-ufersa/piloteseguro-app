/* eslint-disable max-lines-per-function */
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';

import {
  useCheckedTopics,
  useRankingPositionLocally,
  useRankingPositionRegion,
  useTotalTopics,
} from '@/api';
import { useCourses } from '@/api/course';
import { useActiveSeason, useUserScoreList } from '@/api/users';
import {
  useAmountComments,
  useAmountLike,
  useAmountShareTopic,
} from '@/api/users/use-amount';
import type { User } from '@/core/auth/utils';
import { getToken } from '@/core/auth/utils';
import { useSoftKeyboardEffect } from '@/core/keyboard';
import {
  Button,
  FocusAwareStatusBar,
  Link,
  ScrollView,
  Text,
  View,
} from '@/ui';
import NewClassWatchedIcon from '@/ui/icons/new-class-watched-icons';
import NewCommentIcon from '@/ui/icons/new-comment-icon';
import NewLikeIcon from '@/ui/icons/new-like-icon';
import NewProgressIcon from '@/ui/icons/new-progress-icon';
import NewRankingLocalIcon from '@/ui/icons/new-ranking-localicon';
import NewRankingRegionalIcon from '@/ui/icons/new-ranking-regional-icon';
import NewShareIcon from '@/ui/icons/new-share-icon';
import TotalPointsIcon from '@/ui/icons/total-points-icon';

import { CertificateModal } from '../feed/certificate-modal';

export const Profile = () => {
  useSoftKeyboardEffect();
  const [user] = useState<User>(getToken().user);
  const { navigate } = useNavigation();
  const [openModal, setOpenModal] = useState(false);

  const { data: rankingLocally, isLoading } = useRankingPositionLocally();

  const { data: rankingRegion, isLoading: isLoadingRankingRegion } =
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

  const { data: allUserScore, isLoading: isLoadingUserScore } =
    useUserScoreList({
      variables: { id: activeSeason?.id },
    });

  const { data: checkedTopics, isLoading: isLoadingCheckedTopics } =
    useCheckedTopics();
  const { finalizedTopics } = checkedTopics ? checkedTopics : 0;

  const { data: amountLike, isLoading: isLoadingAmountLike } = useAmountLike();

  const { data: amountShareTopic, isLoading: isLoadingAmountShareTopic } =
    useAmountShareTopic();

  const { data: amountCommentsTopic, isLoading: isLoadingAmountCommentsTopic } =
    useAmountComments();

  const { data: totalTopics, isLoading: isLoadingTotalTopics } = useTotalTopics(
    { variables: { id: '' } }
  );

  const getPercentCourse = () => {
    if (totalTopics && totalTopics.length > 0) {
      const value = (finalizedTopics / totalTopics.length) * 100;
      return value.toFixed(0);
    }

    return '0';
  };

  const getTotalScoresByUser = (scores: any) => {
    if (scores)
      return scores.reduce(
        (total: any, score: any) => total + score.scoreType.score,
        0
      );

    return 0;
  };

  if (
    isLoading ||
    isLoadingRankingRegion ||
    isLoadingAmountLike ||
    isLoadingAmountShareTopic ||
    isLoadingAmountCommentsTopic ||
    isLoadingCheckedTopics ||
    isLoadingTotalTopics ||
    isLoadingUserScore
  ) {
    return <View />;
  }

  return (
    <>
      <FocusAwareStatusBar />

      <CertificateModal openModal={openModal} setOpenModal={setOpenModal} />

      <ScrollView className="flex h-full w-full ">
        <View className=" bg-[#FECE48] pt-8 pl-4">
          <Link
            className="text-lg font-semibold"
            text="Perfil"
            onPress={() => {
              navigate('Modules');
            }}
          />
        </View>

        <View className="mb-4 flex w-full flex-col bg-[#FECE48] py-4">
          <Text className="mx-auto text-lg font-semibold">
            {user.name ? user.name.split(' ')[0] : ''}
          </Text>
          <Text className="mx-auto text-sm text-gray-700">
            {user.city ? user.city.name : ''}
            {user.city ? ', ' + user.city.state.abbreviation : ''}
          </Text>
          <Text className="mx-auto text-sm text-gray-700">
            {user.birthDate ? user.birthDate : ''}
          </Text>
          <Text className="mx-auto rounded-lg border border-white text-sm text-gray-700">
            {user.email ? user.email : ''}
          </Text>
          <Text className="mx-auto text-sm text-gray-700">
            {user.telephone ? user.telephone : ''}
          </Text>
          <View className="mx-auto w-[50%]">
            <Button
              testID="login-button"
              label="ALTERAR DADOS"
              onPress={() => navigate('EditProfile')}
              variant="new"
            />
          </View>
        </View>

        <View className="mx-2 gap-y-2 rounded-xl border border-gray-300 bg-white py-2 px-4">
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center justify-center">
              <TotalPointsIcon />
              <Text className="text-blue-40 ml-2">Total de Pontos</Text>
            </View>

            <Text className="font-semibold text-blue-400">
              {allUserScore ? getTotalScoresByUser(allUserScore.scores) : '0'}
            </Text>
          </View>
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center justify-center">
              <NewRankingLocalIcon />
              <Text className="text-blue-40 ml-2">Ranking Local</Text>
            </View>
            <Text className="font-semibold text-blue-400">
              {rankingLocally ? `${rankingLocally.cityRanking}º` : '-'}
            </Text>
          </View>
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center justify-center">
              <NewRankingRegionalIcon />
              <Text className="text-blue-40 ml-2">Ranking Regional</Text>
            </View>
            <Text className="font-semibold text-blue-400">
              {rankingLocally ? `${rankingRegion.stateRanking}º` : '-'}
            </Text>
          </View>
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center justify-center">
              <NewClassWatchedIcon />
              <Text className="text-blue-40 ml-2">Aulas Assistidas</Text>
            </View>
            <Text className="font-semibold text-blue-400">
              {' '}
              {finalizedTopics ? finalizedTopics : '0'}
            </Text>
          </View>
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center justify-center">
              <NewProgressIcon />
              <Text className="text-blue-40 ml-2">Progresso</Text>
            </View>
            <Text className="font-semibold text-blue-400">
              {`${getPercentCourse().toString()}%`}
            </Text>
          </View>
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center justify-center">
              <NewLikeIcon />
              <Text className="text-blue-40 ml-2">Curtidas</Text>
            </View>
            <Text className="font-semibold text-blue-400">
              {amountLike ? amountLike : '-'}
            </Text>
          </View>
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center justify-center">
              <NewShareIcon />
              <Text className="text-blue-40 ml-2">Compartilhamentos</Text>
            </View>
            <Text className="font-semibold text-blue-400">
              {amountShareTopic ? amountShareTopic : '-'}
            </Text>
          </View>
          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center justify-center">
              <NewCommentIcon />
              <Text className="text-blue-40 ml-2">Comentários</Text>
            </View>
            <Text className="font-semibold text-blue-400">
              {amountCommentsTopic ? amountCommentsTopic : '-'}
            </Text>
          </View>
        </View>

        <View className="mx-2 mb-16">
          <Button
            disabled={getPercentCourse() === '100' ? false : true}
            testID="login-button"
            label="CERTIFICADO"
            onPress={() => setOpenModal(true)}
            variant="newc"
          />
          <Link
            className="mx-auto mb-8 font-semibold text-blue-900"
            text="Voltar"
            onPress={() => {
              navigate('Modules');
            }}
          />
        </View>
      </ScrollView>
    </>
  );
};
