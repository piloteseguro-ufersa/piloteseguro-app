import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';
//import type { Courses } from './types';

type Response = any;
type Variables = { id: string }; // as react-query-kit is strongly typed, we need to specify the type of the variables as void in case we don't need them

export const useTopics = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'module',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}/${variables.id}/topics`;
    try {
      const response = await client.get(path);
      return response.data;
    } catch (error) {
      return null;
    }
  },
});

export const useTotalTopics = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'topic',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}?courseId=${variables.id}`;
    try {
      const response = await client.get(path);
      return response.data;
    } catch (error) {
      return null;
    }
  },
});

export const useTotalLikeComments = createQuery<Response, any, AxiosError>({
  primaryKey: 'user/topic',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}?topicId=${variables.id}`;
    try {
      const response = await client.get(path);
      return response.data;
    } catch (error) {
      return null;
    }
  },
});
