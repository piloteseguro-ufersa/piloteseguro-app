/* eslint-disable max-lines-per-function */
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Linking } from 'react-native';
import { useToast } from 'react-native-toast-notifications';

import {
  useChallengeUserScore,
  useWeekChallenge,
} from '@/api/challenge/use-challenge';
import { Button, Link, ScrollView, Text, TouchableOpacity, View } from '@/ui';
import BackArrow from '@/ui/icons/back-arrow';
import NewClassWatchedIcon from '@/ui/icons/new-class-watched-icons';
import WatchedClassesIcon from '@/ui/icons/watched-class-icon';
import { getFormatDate } from '@/utils/utils';

export const Challenge = () => {
  const toast = useToast();
  const { navigate } = useNavigation();

  const { data: weekChallenge } = useWeekChallenge({
    variables: { searchDate: new Date().toString() },
  });

  const { mutate: useChallengeScore, isLoading }: any = useChallengeUserScore();

  const OnPress = (id: any, link: string | null) => {
    useChallengeScore(
      { challengeId: id },
      {
        onSuccess: (request: any) => {
          if (typeof request === 'string') {
            toast.show('Pontos já adquiridos!', {
              type: 'danger',
              duration: 4000,
            });
          } else {
            if (link) {
              Linking.openURL(link);
            }
            toast.show('Pontos adquiridos com sucesso!', {
              type: 'success',
              duration: 4000,
            });
          }
        },
        onError: (error: any) => {
          console.log(error);
        },
      }
    );
  };
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="mb-2 flex flex-col bg-[#FECE48] px-2 pt-16 pb-2">
        <View className="flex flex-row bg-[#FECE48]">
          <TouchableOpacity
            onPress={() => {
              navigate('Modules');
            }}
          >
            <View className="pl-4">
              <BackArrow />
            </View>
          </TouchableOpacity>
          <Text variant="lg" className="mx-auto mb-2 font-bold">
            Desafio Semanal
          </Text>
        </View>
      </View>

      {weekChallenge && weekChallenge.length > 0 ? (
        <View>
          <Text className="mx-auto mb-4 font-semibold text-blue-400">
            Semana {getFormatDate(weekChallenge[0].weeklyChallenge.startAt)} a{' '}
            {getFormatDate(weekChallenge[0].weeklyChallenge.endAt)}
          </Text>
          <View className="mx-4 mb-4 rounded-xl border border-gray-300 p-2">
            <View className="mb-4 flex flex-row justify-between">
              <View className="jutify-center flex flex-row items-center">
                <NewClassWatchedIcon />
                <Text className="ml-2">Acessar o aplicativo</Text>
              </View>
              <View className="flex items-center justify-center">
                <Button
                  variant="newScore"
                  disabled={isLoading}
                  label="+20"
                  onPress={() => OnPress(weekChallenge[0].id, null)}
                />
              </View>
            </View>
            <View className="flex flex-row justify-between">
              <View className="jutify-center flex flex-row items-center">
                <WatchedClassesIcon />
                <Text className="ml-2">Assistir Vídeo</Text>
              </View>
              <View className="flex items-center justify-center">
                <Button
                  variant="newScore"
                  disabled={isLoading}
                  label="+30"
                  onPress={() =>
                    OnPress(weekChallenge[1].id, weekChallenge[1].link)
                  }
                />
              </View>
            </View>
          </View>
        </View>
      ) : (
        <View className="mx-4 mb-4 rounded-xl border border-gray-300 p-2">
          <Text className="mx-auto text-blue-900">
            Não há desafios nessa semana!
          </Text>
        </View>
      )}

      <View>
        <Link
          className="mx-auto mb-8 font-semibold text-blue-900"
          text="Voltar"
          onPress={() => {
            navigate('Modules');
          }}
        />
      </View>
    </ScrollView>
  );
};
