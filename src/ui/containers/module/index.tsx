/* eslint-disable max-lines-per-function */

import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';

import { useProgressTopics, useQuestions, useTopics } from '@/api';
import { Text, TouchableOpacity, View } from '@/ui/core';
import ArrayClassIcon from '@/ui/icons/array-class';
import CloseColapse from '@/ui/icons/close-colapse';
import OpenColapse from '@/ui/icons/open-colapse';
type ModuleProps = {
  id: number;
  title: string;
  iconUrl: string;
  _count: any;
};

type Props = {
  module: ModuleProps;
};

export function CourseMudule({ module }: Props) {
  const [openColpase, setOpenColapse] = useState(false);

  const { navigate } = useNavigation();

  const { data: progressTopics } = useProgressTopics({
    variables: { id: module.id },
  });

  const { data: topicos } = useTopics({
    variables: { id: module.id.toString() },
  });

  const [allQuestionsModule, setAllQuestionsModule] = useState<any>({
    questions: false,
  });

  useEffect(() => {
    fetch(
      `https://piloteseguro.ufersa.edu.br/api/module/${module.id}/questions`
    )
      .then((response) => response.json()) // Parse JSON response
      .then((json) => {
        setAllQuestionsModule(json);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, [module.id]);

  const { data: questionsDB } = useQuestions({
    variables: { moduleId: module.id },
  });

  const countFinishedTopics = () => {
    if (progressTopics && progressTopics.userProgress) {
      return progressTopics.userProgress.filter((p: any) => p.finished === true)
        .length;
    }
    return 0;
  };

  const checkStatus = () => {
    const progress = progressTopics ? Math.trunc(countFinishedTopics()) : 0;
    const numberCourseTopics = module._count.topics;

    if (allQuestionsModule && allQuestionsModule.questions) {
      if (
        progress === numberCourseTopics &&
        questionsDB &&
        questionsDB.finalized
      ) {
        return 'Finalizado';
      } else if (
        progressTopics &&
        progressTopics.userProgress &&
        progressTopics.userProgress.length > 0
      ) {
        return 'Continuar';
      } else {
        return 'Não Iniciado';
      }
    } else {
      if (progress === numberCourseTopics && numberCourseTopics !== 0) {
        return 'Finalizado';
      } else if (
        progressTopics &&
        progressTopics.userProgress &&
        progressTopics.userProgress.length > 0
      ) {
        return 'Continuar';
      } else {
        return 'Não Iniciado';
      }
    }
  };

  return (
    <View
      className={`mb-4 flex w-full flex-row items-center rounded-2xl border border-gray-100 ${
        module._count.topics === 0 ? 'bg-gray-300' : 'bg-white'
      } shadow-lg`}
    >
      <View className="h-full w-[100%] rounded-2xl border-gray-100 ">
        <View
          className={`flex w-full flex-row ${
            !openColpase ? 'rounded-b-2xl' : ''
          } justify-between rounded-t-2xl border-b border-gray-200 bg-[#FECE48] p-4`}
        >
          <TouchableOpacity
            onPress={() => setOpenColapse(!openColpase)}
            className="w-full"
          >
            <View className="flex flex-row justify-between">
              <View className="flex flex-col">
                <Text className={`font-bold text-gray-900`}>
                  {module.title}
                </Text>
                <Text variant="xs" className="text-gray-700">
                  {module._count.topics} aulas
                </Text>
              </View>
              <View>{openColpase ? <OpenColapse /> : <CloseColapse />}</View>
            </View>
          </TouchableOpacity>
        </View>
        {openColpase ? (
          <>
            <TouchableOpacity
              disabled={!(topicos && topicos.topics && topicos.topics.length)}
              className="bg-red-300"
              onPress={() => {
                navigate('Topics', { id: module.id, title: module.title });
              }}
            >
              <View className="bg-white p-2">
                {topicos && topicos.topics && topicos.topics.length ? (
                  <>
                    {topicos.topics.map((item: any, index: number) => (
                      <View
                        className="flex flex-row items-center justify-between px-2"
                        key={index}
                      >
                        <View className="justify-left flex flex-row items-center">
                          <View className="itens-center ml-[-8] flex justify-center">
                            <ArrayClassIcon
                              style={{ transform: [{ scale: 0.5 }] }}
                            />
                          </View>
                          <View className="max-w-[95%]">
                            <Text variant="sm" className="text-gray-600">
                              {item.title}
                            </Text>
                          </View>
                        </View>
                        <Text className="text-sm text-gray-300">30 pt</Text>
                      </View>
                    ))}
                  </>
                ) : (
                  <Text variant="sm" className="mx-auto my-1 text-gray-600">
                    Em breve !
                  </Text>
                )}
              </View>
            </TouchableOpacity>
            <View className="flex flex-row items-center justify-center rounded-b-xl bg-white p-2">
              <View
                className={`flex w-full items-center justify-center rounded-2xl py-1
                          ${
                            checkStatus() === 'Finalizado'
                              ? 'bg-green-600'
                              : checkStatus() === 'Continuar'
                              ? 'bg-blue-500'
                              : 'bg-gray-500'
                          }         
                          `}
              >
                <Text variant="xs" className="text-white">
                  {checkStatus()}
                </Text>
              </View>
            </View>
          </>
        ) : null}
      </View>
    </View>
  );
}
