/* eslint-disable unused-imports/no-unused-vars */
/* eslint-disable max-lines-per-function */
import { useNavigation } from '@react-navigation/native';
import React, { Suspense, useEffect, useState } from 'react';
import {
  Keyboard,
  TouchableWithoutFeedback,
  useWindowDimensions,
} from 'react-native';
import { Linking } from 'react-native';
import RenderHtml from 'react-native-render-html';

import {
  useAddShare,
  useAllShares,
  useContents,
  useFinishProgress,
  useTotalLikeComments,
} from '@/api';
import { useAddLike } from '@/api/likes/use-likes';
import { useSoftKeyboardEffect } from '@/core/keyboard';
import {
  FocusAwareStatusBar,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from '@/ui';
import { ModalLevel } from '@/ui/containers/modals/modal-level';
import BackArrow from '@/ui/icons/back-arrow';
import LikeIcon from '@/ui/icons/like';
import ShareClass from '@/ui/icons/share-class';
import { fetchDataUserDriverLevel, upLevel } from '@/utils/utils';

import { Posts } from './posts';
import Video from './video';

export const Content = ({ route }: any) => {
  useSoftKeyboardEffect();
  //const { user, access } = getToken();

  const { topicId, topicTitle, moduleId, moduleTitle } = route.params;

  const [openLevelModal, setOpenLevelModal] = useState(false);

  const { data: contents } = useContents({ variables: { id: topicId } });
  const {
    data: totalLikesComments,
    refetch: refetchTotalLikesComments,
    isSuccess: isSucessAllComments,
  } = useTotalLikeComments({
    variables: { id: topicId },
  });

  const { data: allShares, refetch: refetchShares } = useAllShares({
    variables: { topicId: topicId },
  });
  const { mutate: finishProgress, isLoading } = useFinishProgress();
  const { mutate: addLike }: any = useAddLike();
  const { mutate: addShare }: any = useAddShare();
  const { width } = useWindowDimensions();
  const { navigate } = useNavigation();

  const [likes, setLikes] = React.useState<any>([]);

  useEffect(() => {
    refetchTotalLikesComments();
  }, [refetchTotalLikesComments]);

  const shareTopic = async () => {
    const oldValue = await fetchDataUserDriverLevel();
    addShare(
      { topicId: topicId },
      {
        onSuccess: async (response: any) => {
          refetchShares();
          shareWatsapp();
          const newValue = await fetchDataUserDriverLevel();
          upLevel(
            oldValue.driverLevel.toString(),
            newValue.driverLevel.toString(),
            setOpenLevelModal
          );
        },
        onError: (error: any) => {
          console.log('Error', error);
          shareWatsapp();
        },
      }
    );
  };

  const likesTopic = async () => {
    const oldValue = await fetchDataUserDriverLevel();
    if (isLiked()) {
      addLike(
        { likeType: 'LIKE', topicId: topicId },
        {
          onSuccess: async (response: any) => {
            setLikes(likes.filter((l: any) => l.topicId !== topicId));
            const newValue = await fetchDataUserDriverLevel();
            upLevel(
              oldValue.driverLevel.toString(),
              newValue.driverLevel.toString(),
              setOpenLevelModal
            );
          },
        }
      );
    } else {
      addLike(
        { likeType: 'LIKE', topicId: topicId },
        {
          onSuccess: async (response: any) => {
            refetchTotalLikesComments();
            const newValue = await fetchDataUserDriverLevel();
            upLevel(
              oldValue.driverLevel.toString(),
              newValue.driverLevel.toString(),
              setOpenLevelModal
            );
          },
        }
      );
    }
  };

  const isLiked = () => {
    const myitens = likes.find((l: any) => l.topicId === topicId);

    return !!myitens;
  };

  const shareWatsapp = async () => {
    try {
      const url = contents && contents.contents[0].url; // replace with your link
      const whatsAppUrl = `whatsapp://send?text=${encodeURIComponent(url)}`;
      await Linking.openURL(whatsAppUrl);
    } catch (error) {
      console.error('Failed to open WhatsApp sharing dialog:', error);
    }
  };

  return (
    <>
      <FocusAwareStatusBar />

      <ModalLevel
        openModal={openLevelModal}
        setOpenModal={setOpenLevelModal}
        func={() => {}}
      />

      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <Suspense fallback={<View />}>
          <View className="flex-1 px-2 pb-16">
            <ScrollView className="">
              <View className="h-[18vh] bg-white">
                <View className="mt-16 flex flex-row items-center">
                  <TouchableOpacity
                    className="bg-white px-4 py-2"
                    onPress={() => {
                      navigate('Topics', { id: moduleId, title: moduleTitle });
                    }}
                  >
                    <View className="">
                      <BackArrow />
                    </View>
                  </TouchableOpacity>

                  <Text className="text-xl font-bold text-gray-900">
                    {topicTitle}
                  </Text>
                </View>
              </View>

              <View>
                <Video
                  videoId={contents && contents.contents[0].url}
                  finishProgress={finishProgress}
                  topicId={topicId}
                  setOpenLevelModal={setOpenLevelModal}
                />
              </View>

              <View className="">
                <View className="flex flex-row items-center justify-center gap-8 py-2">
                  <TouchableOpacity
                    onPress={shareTopic}
                    className="flex flex-row items-center justify-center gap-1"
                  >
                    <ShareClass />
                    <Text className="text-sm font-semibold text-gray-600">
                      {allShares?.shares ? allShares?.shares.length : 0}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={likesTopic}
                    className="flex flex-row items-center justify-center gap-1"
                  >
                    <LikeIcon />
                    <Text className="text-sm font-semibold text-gray-600">
                      {totalLikesComments
                        ? totalLikesComments[0]?.likes.length
                        : []}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View className="border-b-[1px] border-gray-300 pb-4 ">
                {contents && contents.contents[1] ? (
                  <>
                    <Text className="my-2 font-bold">
                      {contents.contents[1].title}
                    </Text>
                    <RenderHtml
                      contentWidth={width}
                      source={{
                        html: `${
                          contents &&
                          contents.contents[1] &&
                          contents.contents[1].content
                        }`,
                      }}
                    />
                  </>
                ) : null}
              </View>

              {isSucessAllComments ? (
                <Posts
                  topicId={topicId}
                  comments={
                    totalLikesComments ? totalLikesComments[0].comments : []
                  }
                  refetchComments={refetchTotalLikesComments}
                  setOpenLevelModal={setOpenLevelModal}
                />
              ) : null}
            </ScrollView>
          </View>
        </Suspense>
      </TouchableWithoutFeedback>
    </>
  );
};
