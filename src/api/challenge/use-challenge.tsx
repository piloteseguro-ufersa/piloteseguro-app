import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Response = any;
type Variables = any;

export const useWeekChallenge = createQuery<Response, Variables, AxiosError>({
  primaryKey: '/challenge',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}?searchDate=${variables.searchDate}`;
    try {
      const response = await client.get(path);
      return response.data;
    } catch (error) {
      console.log(error);
      return null;
    }
  },
});

export const useChallengeUserScore = createMutation<Response, any, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'challenge/userScore',
      method: 'POST',
      data: variables,
    })
      .then((response) => response.data)
      .catch(() => {}),
});
