/* eslint-disable unused-imports/no-unused-vars */
/* eslint-disable max-lines-per-function */
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Avatar } from 'react-native-elements';

import { useFinishQuestions, useSaveAnswerUnique } from '@/api';
import { Button, ScrollView, Text, TouchableOpacity, View } from '@/ui';
import { FocusAwareStatusBar } from '@/ui';
import { ModalLevel } from '@/ui/containers/modals/modal-level';
import BackArrow from '@/ui/icons/back-arrow';
import { fetchDataUserDriverLevel, upLevel } from '@/utils/utils';

import { ModalAnswer } from './modal';
//import { arrayQuestions } from './moch';
import Radio from './radio';
export const Questions = ({ route }: any) => {
  const { moduleId } = route.params;
  const { moduleTitle } = route.params;
  const { arrayQuestions } = route.params;
  const { navigate } = useNavigation();

  const [indexArrayQuestion, setIndexArrayQuestion] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState(
    arrayQuestions[indexArrayQuestion]
  );
  const [chooseOption, setChooseOption] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [openLevelModal, setOpenLevelModal] = useState(false);
  const [openLevelModalQuestion, setOpenLevelModalQuestion] = useState(false);
  const [info, setInfo] = useState('');
  const [totalCorrectAnswer, setTotalCorrectAnswer] = useState(0);
  const [disableButtonTest, setDisableButtonTest] = useState(false);
  const { mutate: saveAnswer, isLoading: isLoadingSaveAnswer } =
    useSaveAnswerUnique();

  const { mutate: finishQuestionnare, isLoading: isLoadingFinishQuestionnare } =
    useFinishQuestions();

  const redirect = () => {
    navigate('Topics', { id: moduleId, title: moduleTitle });
  };

  const nextQuestion = () => {
    // Obtem a próxima questão da lista
    setIndexArrayQuestion(indexArrayQuestion + 1);
    setActiveQuestion(arrayQuestions[indexArrayQuestion + 1]);

    // Reseta a opção escolhida e o número de tentativas
    setChooseOption(0);
    setOpenModal(false);
  };

  const confirmAnswer = async () => {
    const oldValue = await fetchDataUserDriverLevel();
    saveAnswer(
      {
        choiceId: chooseOption,
      },
      {
        onSuccess: async (response) => {
          if (chooseOption === activeQuestion.correctAnswer) {
            setTotalCorrectAnswer(totalCorrectAnswer + 1);
            setInfo('success');

            const newValue = await fetchDataUserDriverLevel();
            const subiuNivel = upLevel(
              oldValue.driverLevel.toString(),
              newValue.driverLevel.toString(),
              setOpenLevelModalQuestion
            );
            if (!subiuNivel) setOpenModal(true);
          } else {
            setInfo('error');
            setOpenModal(true);
          }
        },
        onError: (error) => {
          redirect();
        },
      }
    );
  };

  const getTotalScore = () => {
    return totalCorrectAnswer * 10;
  };

  return (
    <>
      <FocusAwareStatusBar />

      <ModalLevel
        openModal={openLevelModalQuestion}
        setOpenModal={setOpenLevelModalQuestion}
        func={() => setOpenModal(true)}
      />

      <ModalLevel
        openModal={openLevelModal}
        setOpenModal={setOpenLevelModal}
        func={() => {}}
      />

      <ModalAnswer
        openModal={openModal}
        setOpenModal={setOpenModal}
        info={info}
        func={nextQuestion}
      />

      <View className="flex-1 bg-white">
        {/** Header */}
        <View className="flex h-[15vh] flex-row bg-[#FECE48] pt-16">
          <TouchableOpacity
            className="my-3 rounded-2xl bg-[#FECE48]"
            onPress={() => {
              navigate('Topics', { id: moduleId, title: moduleTitle });
            }}
          >
            <View className="mx-4 my-auto">
              <BackArrow />
            </View>
          </TouchableOpacity>
          <View className="mx-auto flex justify-center">
            <Text className="text-2xl font-bold text-black">
              Teste seus conhecimentos
            </Text>
          </View>
        </View>
        {/** Body */}
        <ScrollView className="mt-4">
          {indexArrayQuestion >= arrayQuestions.length ? (
            <ScrollView className="mx-4 rounded-xl border border-gray-300 bg-white p-4 shadow-lg ">
              <View>
                <Text className="mx-auto text-xl font-bold">Parabéns !</Text>
                <Text className="mx-auto mt-4 text-center text-sm text-gray-500">
                  Chegamos ao final do teste. Clique no botão abaixo para
                  concluir!
                </Text>
                <Text className="mx-auto mt-4 text-xl font-bold text-gray-500">
                  Pontuação total: {getTotalScore()}
                </Text>
                <Button
                  disabled={disableButtonTest}
                  className={`mt-4 flex items-center justify-center rounded-2xl bg-blue-400 p-2 py-3 font-bold text-white`}
                  label="CONCLUIR TESTE"
                  onPress={async () => {
                    const oldValue = await fetchDataUserDriverLevel();

                    finishQuestionnare(
                      { moduleId: moduleId },
                      {
                        onSuccess: async () => {
                          setDisableButtonTest(true);
                          const newValue = await fetchDataUserDriverLevel();

                          const returnScreen = upLevel(
                            oldValue.driverLevel.toString(),
                            newValue.driverLevel.toString(),
                            () => {}
                          );
                          if (returnScreen) {
                            setOpenLevelModal(true);
                          } else {
                            redirect();
                          }
                        },
                      }
                    );
                  }}
                />
              </View>
            </ScrollView>
          ) : (
            <ScrollView className="mx-4 mb-8 rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
              <View className="flex w-full items-center justify-center">
                <Avatar
                  rounded
                  size="medium"
                  source={{ uri: 'https://i.ibb.co/L1TXpjM/img.png' }}
                />
              </View>
              <View className="mt-1">
                <Text className="text-sm font-bold">
                  {activeQuestion.title}
                </Text>
              </View>
              <View>
                <Radio
                  options={activeQuestion.options}
                  chooseOption={chooseOption}
                  setChooseOption={setChooseOption}
                />
              </View>
              <View>
                <Button
                  loading={isLoadingSaveAnswer}
                  disabled={chooseOption === 0 || isLoadingSaveAnswer}
                  className={`my-4 flex items-center justify-center rounded-2xl ${
                    chooseOption === 0 ? 'bg-gray-500' : 'bg-blue-500'
                  }  p-2 py-3 font-bold text-white`}
                  label="Confirmar resposta"
                  onPress={confirmAnswer}
                />
              </View>
              {/** Rodapé */}
              <View>
                <Text className="mx-auto mt-2 font-semibold">
                  {`Pergunta ${indexArrayQuestion + 1} de ${
                    arrayQuestions.length
                  }`}
                </Text>
              </View>
            </ScrollView>
          )}
        </ScrollView>
      </View>
    </>
  );
};
