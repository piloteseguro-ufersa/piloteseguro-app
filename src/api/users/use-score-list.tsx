import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';
//import type { Courses } from './types';

type Response = any;
type Variables = { id: string };

export const useUserScoreList = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'user/score/season',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}/${variables.id}`;
    try {
      const response = await client.get(path);
      return response.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
});

export const useActiveSeason = createQuery<Response, Variables, AxiosError>({
  primaryKey: '/season/active/course',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}/${variables.id}`;
    try {
      const response = await client.get(path);
      return response.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
});
