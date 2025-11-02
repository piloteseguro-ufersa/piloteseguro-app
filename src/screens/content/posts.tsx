/* eslint-disable max-lines-per-function */
import React, { useReducer, useState } from 'react';

import { useAddComment } from '@/api';
import { getToken } from '@/core/auth/utils';
import { View } from '@/ui';
import { fetchDataUserDriverLevel, upLevel } from '@/utils/utils';

import { InputPost } from './input-post';
import { Post } from './post';

function reducer(state: any, action: any) {
  switch (action.type) {
    case 'ADD_LIKE':
      return addLike(state, action.payload);
    case 'ADD_POST':
      return addPost(state, action.payload);
    default:
      return state;
  }
}

const addPost = (state: any, payload: any) => {
  if (payload.parentId) {
    return state.map((item: any) => {
      if (item.id === payload.parentId) {
        return {
          ...item,
          replies: [...item.replies, payload],
        };
      } else {
        return item;
      }
    });
  }
  return [...state, payload];
};

const addLike = (state: any, payload: any) => {
  const newState =
    state &&
    state.map((item: any) => {
      if (item.id === payload.idPost) {
        return getLikedIten(item, payload);
      } else {
        if (item.replies && item.replies.length > 0) {
          return { ...item, replies: addLike(item.replies, payload) };
        } else {
          return item;
        }
      }
    });

  return newState;
};

const getLikedIten = (item: any, payload: any) => {
  return isLiked(item, payload)
    ? {
        ...item,
        likes: item.likes.filter((iLike: any) => iLike.id !== payload.id),
      }
    : {
        ...item,
        likes: [...item.likes, { id: payload.id, user: payload.user }],
      };
};

const isLiked = (item: any, payload: any) => {
  const myitens = item.likes.find((iLike: any) => iLike.id === payload.id);

  return !!myitens;
};

type Props = {
  topicId: string;
  comments: any;
  refetchComments: any;
  setOpenLevelModal?: any;
};

export const Posts = ({
  topicId,
  comments,
  refetchComments,
  setOpenLevelModal,
}: Props) => {
  const { user } = getToken();
  const [state, dispatch] = useReducer(reducer, comments);
  const [text, setText] = useState('');
  const { mutate: addComment } = useAddComment();

  const sendPost = async () => {
    const oldValue = await fetchDataUserDriverLevel();
    addComment(
      { comment: text, topicId: topicId },
      {
        onSuccess: async (response: any) => {
          const { result } = response;
          refetchComments();
          dispatch({
            type: 'ADD_POST',
            payload: {
              id: result.id,
              createdAt: result.createdAt,
              comment: result.comment,
              parentId: result.parentId,
              user: {
                id: user.id,
                person: {
                  name: user.name,
                  city: {
                    name: user.city.name,
                  },
                  state: {
                    abbreviation: user.city.state.abbreviation,
                  },
                },
              },
              likes: [],
              replies: [],
            },
          });
          setText('');
          const newValue = await fetchDataUserDriverLevel();
          upLevel(
            oldValue.driverLevel.toString(),
            newValue.driverLevel.toString(),
            setOpenLevelModal
          );
        },
      }
    );
  };

  return (
    <>
      <View className="mt-2">
        {state &&
          state.length > 0 &&
          state.map((item: any, index: number) => (
            <View key={index}>
              <Post
                post={item}
                answer={true}
                dispatch={dispatch}
                topicId={topicId}
                refetchComments={refetchComments}
              />
              {item.replies &&
                item.replies.map((itemChildren: any, indexChildren: number) => (
                  <View key={indexChildren} className="ml-4">
                    <Post
                      post={itemChildren}
                      answer={false}
                      dispatch={dispatch}
                      topicId={topicId}
                      refetchComments={refetchComments}
                    />
                  </View>
                ))}
            </View>
          ))}
        <View>
          <InputPost
            text={text}
            setText={setText}
            sendFunc={sendPost}
            isCanceled={false}
          />
        </View>
      </View>
    </>
  );
};
