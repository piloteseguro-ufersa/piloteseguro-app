/* eslint-disable max-lines-per-function */
import { useIsFocused } from '@react-navigation/native';
import React, { useLayoutEffect } from 'react';

import { useCourses } from '@/api/course';
import { useActiveSeason, useUserScoreList } from '@/api/users';
import { useDriverLevel } from '@/api/users/use-driver-level';
import { FocusAwareStatusBar, ScrollView, Text, View } from '@/ui';
import PilotoAvancadoIcon from '@/ui/icons/piloto-avancado-icon';
import PilotoBasicoIcon from '@/ui/icons/piloto-basico-icon';
import PilotoExpertIcon from '@/ui/icons/piloto-expert-icon';
import PilotoInicianteIcon from '@/ui/icons/piloto-iniciante-icon';
import PilotoIntermediarioIcon from '@/ui/icons/piloto-intermediario-icon';
import PilotoMestreIcon from '@/ui/icons/piloto-mestre-icon';

import ItemScore from './item-score';

export const Feed = () => {
  //const { user } = getToken();
  const isFocused = useIsFocused();

  // buscando os cursos cadastrados
  const { data: data1 } = useCourses();
  // filtrando o curso ativo
  let activeCourse: any = data1?.courses.find((c: any) => c.active === true);

  const { data: activeSeason } = useActiveSeason({
    variables: {
      id: activeCourse?.id,
    },
  });

  const {
    data: allUserScore,
    isLoading,
    refetch,
  } = useUserScoreList({
    variables: { id: activeSeason?.id },
  });
  const {
    data: userDriverLevel,
    isLoading: isLoadingUserDriverLevel,
    refetch: refechUserDriverLevel,
  } = useDriverLevel();

  useLayoutEffect(() => {
    refetch();
    refechUserDriverLevel();
  }, [isFocused, refetch, refechUserDriverLevel]);

  if (isLoading || isLoadingUserDriverLevel) {
    return <View />;
  }

  return (
    <>
      <FocusAwareStatusBar />

      <ScrollView className="flex-1 bg-white">
        <View className="h-[15vh] bg-[#FECE48]">
          <View className="mt-16 flex flex-row items-center">
            <Text className="m-auto text-xl font-bold text-gray-900">
              Programa de Pontos
            </Text>
          </View>
        </View>

        <View className="mb-8 flex flex-col bg-[#FECE48]">
          <View className="mx-auto">
            {userDriverLevel && userDriverLevel.driverLevel === 'Básico' && (
              <PilotoBasicoIcon
                style={{ transform: [{ scale: 1 }] }}
                width={100}
                height={100}
              />
            )}
            {userDriverLevel && userDriverLevel.driverLevel === 'Iniciante' && (
              <PilotoInicianteIcon
                style={{ transform: [{ scale: 1 }] }}
                width={100}
                height={100}
              />
            )}
            {userDriverLevel &&
              userDriverLevel.driverLevel === 'Intermediário' && (
                <PilotoIntermediarioIcon
                  style={{ transform: [{ scale: 1 }] }}
                  width={100}
                  height={100}
                />
              )}
            {userDriverLevel && userDriverLevel.driverLevel === 'Avançado' && (
              <PilotoAvancadoIcon
                style={{ transform: [{ scale: 1 }] }}
                width={100}
                height={100}
              />
            )}
            {userDriverLevel && userDriverLevel.driverLevel === 'Expert' && (
              <PilotoExpertIcon
                style={{ transform: [{ scale: 1 }] }}
                width={100}
                height={100}
              />
            )}
            {userDriverLevel && userDriverLevel.driverLevel === 'Mestre' && (
              <PilotoMestreIcon
                style={{ transform: [{ scale: 1 }] }}
                width={100}
                height={100}
              />
            )}
          </View>
          <View className="mx-auto mb-4 flex w-1/3 flex-col rounded-2xl border border-gray-100 bg-white">
            <Text className="my-0 mx-auto p-0 text-sm font-bold text-gray-900">
              {userDriverLevel ? userDriverLevel.totalScore : '0'}
            </Text>
            <Text className="text-gray-4 my-0 mx-auto p-0 text-xs">PONTOS</Text>
          </View>
          <Text
            variant="lg"
            className="mx-auto mb-2 font-semibold text-gray-600"
          >
            Histórico de Pontos Conquistados
          </Text>

          <View className="w-full bg-white px-2">
            <View className="mt-4 mb-16 flex w-full flex-col rounded-xl border border-gray-100 bg-white p-2 shadow-lg">
              {allUserScore &&
                allUserScore.scores.map((score: any) => (
                  <View key={score.id}>
                    <ItemScore
                      score={score.scoreType.score}
                      date={score.createdAt}
                      title={score.scoreType.name}
                      type={score.scoreType.id}
                    />
                  </View>
                ))}
              {!(allUserScore && allUserScore.scores.length > 0) && (
                <Text
                  variant="sm"
                  className="mx-auto mb-2 font-semibold text-gray-500"
                >
                  Nenhuma pontuação encontrada!
                </Text>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </>
  );
};

/* 
  const [openModalCertificate, setOpenModalCertificate] = useState(false);
  const [openModalExam, setOpenModalExam] = useState(false);

  const { data: checkedTopics, refetch } = useCheckedTopics();
  const { finalizedTopics } = checkedTopics ? checkedTopics : 0;

  const { data: totalScore, refetch: refechTotalScore } = useTotalScore();

  const { data: releaseDate, refetch: refechReleaseDate } = useNotice();

  const { data: totalResponses, refetch: refetchTotalResponses } =
    useTotalResponses();

  const { data: totalTopics } = useTotalTopics({ variables: { id: '' } });

  // buscando os cursos cadastrados
  const { data: data1 } = useCourses();
  // filtrando o curso ativo
  let activeCourse: any = data1?.courses.find((c: any) => c.active === true);

  let variables = { id: activeCourse?.id };

  const { data: apiModules } = useModules({
    variables,
  });

  useLayoutEffect(() => {}, []);

  useEffect(() => {
    refetch();
    refechTotalScore();
    refechReleaseDate();
    refetchTotalResponses();
  }, [
    isFocused,
    refetch,
    refechTotalScore,
    refechReleaseDate,
    refetchTotalResponses,
  ]);
 */

/** Modal para solicitar a obtenção do certificado 
       *  <CertificateModal
        openModal={openModalCertificate}
        setOpenModal={setOpenModalCertificate}
      />
      */

/* <ClassesBoard
            checkedTopics={finalizedTopics}
            apiModules={apiModules}
            totalResponses={totalResponses}
            totalTopics={totalTopics}
          />

          <ScoreBoard
            totalScore={totalScore}
            totalResponses={totalResponses}
            apiModules={apiModules}
          />

          <CertificateBoard
            setOpenModalCertificate={setOpenModalCertificate}
            setOpenModalExam={setOpenModalExam}
            user={user}
            checkedTopics={finalizedTopics}
            totalScore={totalScore}
            apiModules={apiModules}
            totalResponses={totalResponses}
            releaseDate={releaseDate}
          /> */
