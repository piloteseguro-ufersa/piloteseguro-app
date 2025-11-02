/* eslint-disable max-lines-per-function */
import { useIsFocused, useNavigation } from '@react-navigation/native';
import React, { useEffect, useLayoutEffect, useState } from 'react';

import {
  useProgressTopics,
  useQuestions,
  useStartProgress,
  useTopics,
} from '@/api';
import { useSoftKeyboardEffect } from '@/core/keyboard';
import {
  Button,
  FocusAwareStatusBar,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from '@/ui';
import BackArrow from '@/ui/icons/back-arrow';
import BannerTest from '@/ui/icons/banner-test';

export const Topics = ({ route }: any) => {
  useSoftKeyboardEffect();
  const isFocused = useIsFocused();
  const { id } = route.params;

  const { title } = route.params;
  const { navigate } = useNavigation();
  const {
    data: topicos,
    isSuccess,
    isLoading: isLoadingTopics,
  } = useTopics({ variables: { id: id } });

  const { data: progressTopics, refetch } = useProgressTopics({
    variables: { id: id },
  });

  const {
    data: questionsDB,
    isLoading: isLoadingQuestions,
    refetch: refetchQuestionsDb,
  } = useQuestions({
    variables: { moduleId: id },
  });

  const { mutate: startProgress } = useStartProgress();

  const checkTopic = (topicId: any) => {
    const existTopic = progressTopics.userProgress.filter(
      (p: any) => p.topic.id === topicId && p.finished === true
    );
    return existTopic.length > 0 ? true : false;
  };

  const isDisabledTest = () => {
    const finalizados =
      progressTopics && progressTopics.userProgress
        ? progressTopics.userProgress.filter(
            (item: any) => item.finished === true
          )
        : [];

    if (
      progressTopics &&
      topicos &&
      finalizados.length === topicos.topics.length
    ) {
      if (!questionsDB.length) return true;
      else return false;
    }

    return true;
  };

  const [allQuestionsModule, setAllQuestionsModule] = useState<any>({
    questions: false,
  });

  useEffect(() => {
    fetch(`https://piloteseguro.ufersa.edu.br/api/module/${id}/questions`)
      .then((response) => response.json()) // Parse JSON response
      .then((json) => {
        setAllQuestionsModule(json);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, [id]);

  useLayoutEffect(() => {
    refetch();
    refetchQuestionsDb();
  }, [isFocused, refetchQuestionsDb, refetch]);

  if (isLoadingQuestions || isLoadingTopics) {
    return <View />;
  }

  return (
    <>
      <FocusAwareStatusBar />
      <View className="flex-1 bg-white">
        <View className="h-[16vh] bg-[#FECE48]">
          <View className="mt-16 flex flex-row items-center">
            <TouchableOpacity
              className="bg-[#FECE48] px-4 py-2"
              onPress={() => {
                navigate('Modules');
              }}
            >
              <View className="">
                <BackArrow />
              </View>
            </TouchableOpacity>
            <Text className="text-xl font-bold text-gray-900">{title}</Text>
          </View>
        </View>
        {/* mb-4 flex w-full flex-row items-center rounded-2xl border border-gray-100 bg-white p-2 shadow-lg */}
        <ScrollView className="mt-2 mb-16 bg-white">
          <View className="flex bg-white p-2">
            {isSuccess && topicos ? (
              <>
                {topicos.topics.map((t: any) => (
                  <View
                    key={t.id}
                    className="mb-4 flex w-full flex-col items-center rounded-xl border border-gray-200 bg-white pb-4 shadow-lg"
                  >
                    <View className="h-26 mb-2 w-full overflow-hidden">
                      <Image
                        className="h-32 w-full rounded-t-xl object-cover"
                        source={{
                          uri: t.thumbnailUrl,
                        }}
                      />
                    </View>
                    <View className="flex w-full flex-col">
                      <Text className="text-md ml-2 font-bold">{t.title}</Text>
                      <Button
                        className={`mx-2 mt-2 flex items-center justify-center rounded-2xl ${
                          checkTopic(t.id) ? 'bg-gray-400' : 'bg-[#FECE48]'
                        }  p-2 font-bold text-white`}
                        label={`${
                          checkTopic(t.id) ? 'ASSISTIR NOVAMENTE' : 'ASSISTIR'
                        }`}
                        onPress={() => {
                          startProgress({ topicId: t.id });
                          navigate('Content', {
                            topicId: t.id,
                            topicTitle: t.title,
                            moduleId: id,
                            moduleTitle: title,
                          });
                        }}
                        variant="outline"
                      />
                    </View>
                  </View>
                ))}

                {allQuestionsModule.questions ? (
                  <>
                    <View className="flex w-full flex-col rounded-2xl border border-gray-200 bg-white pb-4">
                      <View className="relative rounded-2xl bg-blue-50 p-2">
                        <BannerTest />
                        <View className="absolute top-[90px] left-[40px]">
                          <Text className="mx-auto text-xs text-blue-400">
                            Responda corretamente
                          </Text>
                          <Text className="mx-auto text-xs text-blue-400">
                            e{' '}
                            <Text className="text-xs font-semibold text-blue-400">
                              ganhe pontos!
                            </Text>
                          </Text>
                        </View>
                      </View>

                      <View className="px-4">
                        <Text className="text-md mt-1 text-gray-500">
                          {`${
                            questionsDB.length
                              ? `${questionsDB.length} questões`
                              : 'Todas as questões já foram respondidas'
                          }`}
                        </Text>
                        <Text className="text-md font-bold">
                          Responda e ganhe pontos
                        </Text>
                        <Button
                          className={`mx-2 mt-2 flex items-center justify-center rounded-2xl ${
                            isDisabledTest() ? 'bg-gray-400' : 'bg-yellow-500'
                          } p-2 font-bold text-white`}
                          label="RESPONDER"
                          disabled={isDisabledTest()}
                          variant="outline"
                          onPress={() => {
                            navigate('Questions', {
                              moduleId: id,
                              moduleTitle: title,
                              arrayQuestions: questionsDB,
                            });
                          }}
                        />
                      </View>
                    </View>
                  </>
                ) : null}
              </>
            ) : (
              <View className="h-[50vh]">
                <Text className="m-auto text-xl font-semibold text-white">
                  Não há itens cadastrados!
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </>
  );
};
