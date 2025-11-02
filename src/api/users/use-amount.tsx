/* eslint-disable unused-imports/no-unused-vars */
import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';
//import type { Courses } from './types';

type Response = any;
type Variables = any;

export const useAmountLike = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'user/total-like-score',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}`;
    try {
      const response = await client.get(path);
      return response.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
});

export const useAmountShareTopic = createQuery<Response, Variables, AxiosError>(
  {
    primaryKey: 'user/total-shared-topics-score',
    queryFn: async ({ queryKey: [primaryKey, variables] }) => {
      const path = `${primaryKey}`;
      try {
        const response = await client.get(path);
        return response.data;
      } catch (error) {
        console.log(error);
        return null;
      }
    },
  }
);

export const useAmountComments = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'user/total-comment-topics-score',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}`;
    try {
      const response = await client.get(path);
      return response.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
});
