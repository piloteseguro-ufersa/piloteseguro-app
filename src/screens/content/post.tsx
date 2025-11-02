/* eslint-disable max-lines-per-function */

import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';

import { useAddComment, useAddLike } from '@/api';
import { getToken } from '@/core/auth/utils';
import { Text, View } from '@/ui';
import AnswerIcon from '@/ui/icons/answer';
import LikeIcon from '@/ui/icons/like';
import { getFormatDate } from '@/utils/utils';

import { InputPost } from './input-post';
type Props = {
  post: any;
  answer: boolean;
  dispatch: any;
  topicId: string;
  refetchComments: any;
};

export function Post({
  post,
  answer,
  dispatch,
  topicId,
  refetchComments,
}: Props) {
  const { user } = getToken();
  const [text, setText] = useState('');
  const [answerPost, setAnswerPost] = useState(0);
  const { mutate: addComment } = useAddComment();
  const { mutate: addLike }: any = useAddLike();

  const sendPost = () => {
    addComment(
      { comment: text, topicId: topicId, parentId: post.id },
      {
        onSuccess: (response: any) => {
          const { result } = response;

          refetchComments();
          dispatch({
            type: 'ADD_POST',
            payload: {
              id: result.id,
              createdAt: result.createdAt,
              comment: result.comment,
              parentId: post.id,
              user: {
                person: {
                  name: user.name,
                  city: {
                    name: user.city.name,
                  },
                  state: {
                    abbreviation: user.city.state.abbreviation,
                  },
                },
                id: user.id,
              },
              likes: [],
              replies: [],
            },
          });
          setText('');
          setAnswerPost(0);
        },
      }
    );
  };

  const sendLike = () => {
    addLike(
      { likeType: 'LIKE', commentId: post.id },
      {
        onSuccess: (response: any) => {
          const { result } = response;

          refetchComments();

          dispatch({
            type: 'ADD_LIKE',
            payload: {
              idPost: post.id,
              id: result.id,
              user: {
                id: user.id,
                person: {
                  name: user.name,
                },
              },
            },
          });
        },
      }
    );
  };

  return (
    <>
      <View className="mt-2 rounded-xl border border-gray-300 p-2 shadow-2xl">
        {/** Cabeçalho */}
        <View className="flex flex-row justify-between">
          <View>
            <Text className="text-sm  text-gray-800">
              {post.user ? post.user.person.name.split(' ')[0] : ''}
            </Text>
            <Text className="text-sm text-gray-600">
              {post.user &&
              post.user.person &&
              post.user.person.city &&
              post.user.person.state
                ? `${post.user.person.city.name}-${post.user.person.state.abbreviation}`
                : ''}
            </Text>
          </View>
          <View>
            <Text className="text-sm text-gray-500">
              {getFormatDate(post.createdAt)}
            </Text>
          </View>
        </View>

        {/** Corpo do post */}
        <View className="mt-2">
          <Text className="text-sm text-gray-400">{post.comment}</Text>
        </View>

        {/** Rodapé */}
        <View className="mt-2 flex flex-row items-center justify-between">
          <TouchableOpacity onPress={sendLike} className="">
            <View className="flex flex-row gap-2">
              <View>
                <LikeIcon />
              </View>
              <Text className="pt-1 text-sm font-semibold text-gray-500">
                {post.likes ? post.likes.length : '0'}
              </Text>
            </View>
          </TouchableOpacity>
          {answer ? (
            <TouchableOpacity onPress={() => setAnswerPost(post.id)}>
              <View className="flex flex-row gap-2">
                <View>
                  <AnswerIcon />
                </View>
                <Text className="text-sm text-gray-800">Responder</Text>
              </View>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {answerPost === post.id ? (
        <InputPost
          text={text}
          setText={setText}
          sendFunc={sendPost}
          isCanceled={true}
          cancelFunc={() => setAnswerPost(0)}
        />
      ) : null}
    </>
  );
}
