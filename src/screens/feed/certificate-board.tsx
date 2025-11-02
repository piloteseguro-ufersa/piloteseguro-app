/* eslint-disable max-lines-per-function */
import type { SetStateAction } from 'react';
import React from 'react';

import { Button, Text, View } from '@/ui';
import Check from '@/ui/icons/check';
import NotCheck from '@/ui/icons/not-check';

type Props = {
  setOpenModalCertificate: React.Dispatch<SetStateAction<boolean>>;
  setOpenModalExam: React.Dispatch<SetStateAction<boolean>>;
  user: any;
  checkedTopics: number;
  totalScore: number;
  apiModules: any;
  totalResponses: number;
  releaseDate: any;
};

export const CertificateBoard = ({
  setOpenModalCertificate,
  setOpenModalExam,
  user,
  checkedTopics,
  totalScore,
  apiModules,
  totalResponses,
}: Props) => {
  // Função que verifica se o usuário completou o cadastro
  const isCompleteRegistration = () => {
    if (
      user.cpf &&
      user.zipCode &&
      user.imageCnh &&
      user.imageResidence &&
      user.avatar
    ) {
      return true;
    } else {
      return false;
    }
  };

  const isCheckedModules = () => {
    if (
      checkedTopics >= apiModules.modules.length * 3 &&
      totalResponses >= apiModules.modules.length * 5
    ) {
      return true;
    }

    return false;
  };

  const isCheckedScore = () => {
    if (totalScore >= 500) {
      return true;
    }

    return false;
  };

  const isCheckedCertificateExam = (): boolean => {
    if (!(isCompleteRegistration() && isCheckedModules() && isCheckedScore())) {
      return true;
    }

    return false;
  };

  return (
    <View className="flex w-full flex-col rounded-2xl bg-white p-4">
      <Text className="mb-2 font-bold">Certificado</Text>
      <View className="mb-1 flex flex-row justify-between">
        <Text className="text-sm text-gray-600">Cadastro completo</Text>
        <View className="flex w-[50px] items-center">
          {isCompleteRegistration() ? <Check /> : <NotCheck />}
        </View>
      </View>
      <View className="mb-1 flex flex-row justify-between">
        <Text className="text-sm text-gray-600">
          {apiModules && apiModules.modules.length} módulos concluídos
        </Text>
        <View className="flex w-[50px] items-center">
          {isCheckedModules() ? <Check /> : <NotCheck />}
        </View>
      </View>
      <View className="flex flex-row justify-between">
        <Text className="text-sm text-gray-600">50% dos pontos</Text>
        <View className="flex w-[50px] items-center">
          {isCheckedScore() ? <Check /> : <NotCheck />}
        </View>
      </View>
      <View>
        <Button
          className={`mt-4 flex items-center justify-center rounded-2xl ${
            !isCheckedCertificateExam() ? 'bg-green-500' : 'bg-gray-400'
          } p-2 font-bold`}
          disabled={isCheckedCertificateExam()}
          label="SOLICITAR CERTIFICADO"
          onPress={() => {
            setOpenModalCertificate(true);
          }}
          variant="outline_tertiary"
        />
      </View>
      <View>
        <Button
          className={`mt-4 flex items-center justify-center rounded-2xl border 
                ${
                  !isCheckedCertificateExam()
                    ? 'border-blue-400'
                    : 'border-gray-400'
                } bg-white p-2 font-bold`}
          disabled={isCheckedCertificateExam()}
          label="INSCRIÇÃO NA SEGUNDA FASE"
          onPress={() => {
            setOpenModalExam(true);
          }}
          variant={
            !isCheckedCertificateExam()
              ? 'outline_secondary'
              : 'outline_quaternary'
          }
        />
      </View>
    </View>
  );
};
