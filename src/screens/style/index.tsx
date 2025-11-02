/* eslint-disable max-lines-per-function */
import { useIsFocused, useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import * as Progress from 'react-native-progress';

import { useCheckedTopics, useTotalTopics } from '@/api';
import { useCourses } from '@/api/course/';
import { useModules } from '@/api/module/use-modules';
import {
  CourseMudule,
  FocusAwareStatusBar,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from '@/ui';
import { HeaderMudule } from '@/ui';
import WeekChallengeIcon from '@/ui/icons/week-challeng-icon';

import { useVersionCheck } from './use-version';

export const Style = () => {
  const isFocused = useIsFocused();
  const [isCourseId, setIsCourseId] = React.useState(false);
  const { navigate } = useNavigation();
  /* const currentVersion = DeviceInfo.getVersion();
  const latestVersion = VersionCheck.getLatestVersion();
  console.log(currentVersion);
  console.log(latestVersion); */
  useVersionCheck();
  // buscando os cursos cadastrados
  const { data: data1 } = useCourses();
  // filtrando o curso ativo
  let activeCourse: any = data1?.courses.find((c: any) => c.active === true);

  let variables = { id: activeCourse?.id };

  // buscando os módulos do curso ativo
  const { data: apiModules } = useModules({
    variables,
    enabled: isCourseId,
  });

  const { data: totalTopics, refetch: refetchTotalTopics } = useTotalTopics({
    variables: { id: '' },
  });

  const { data: checkedTopics, refetch: refetchCheckedTopics } =
    useCheckedTopics();
  const { finalizedTopics } = checkedTopics ? checkedTopics : 0;

  const getPercentCourse = (): number => {
    if (totalTopics && totalTopics.length > 0) {
      const value = finalizedTopics / totalTopics.length;
      //console.log(value.toFixed(2));
      return parseFloat(value.toFixed(2));
    }

    return 0;
  };

  useEffect(() => {
    if (variables.id) {
      setIsCourseId(true);
    }
  }, [variables.id]);

  useEffect(() => {
    refetchTotalTopics();
    refetchCheckedTopics();
  }, [isFocused, refetchCheckedTopics, refetchTotalTopics]);

  return (
    <>
      <FocusAwareStatusBar />

      <View className={`flex-1 bg-[#FECE48]`}>
        <View className="mt-8 h-[22vh] justify-center p-4">
          <HeaderMudule />
        </View>
        <ScrollView className={`flex flex-col bg-white p-4`}>
          <Text variant="h2" className="font-bold">
            {activeCourse ? activeCourse.name : ''}
          </Text>
          <View className="mb-4 flex flex-row items-center justify-center">
            <Progress.Bar progress={getPercentCourse()} width={280} />
            <View className="ml-2 rounded-xl border border-gray-300 p-1">
              <Text className="text-sm">{`${(getPercentCourse() * 100)
                .toFixed(0)
                .toString()} %`}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigate('Challenge')}>
            <View className="mb-4 w-full rounded-xl border border-gray-300">
              <WeekChallengeIcon />
            </View>
          </TouchableOpacity>

          <View className="mb-24">
            {apiModules
              ? apiModules?.modules?.map((m: any, index: any) => (
                  <CourseMudule key={index} module={m} />
                ))
              : null}
          </View>
        </ScrollView>
      </View>
    </>
  );
};
