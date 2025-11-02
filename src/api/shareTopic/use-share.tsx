import type { AxiosError } from 'axios';
import { createMutation, createQuery } from 'react-query-kit';

import { client } from '../common';
import type { Share } from './types';

type Variables = { title: string; body: string; userId: number };
type VariablesGet = { topicId: string };
type Response = Share;
type ResponseGet = { shares: Share[] };

export const useAddShare = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'topic/share',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});

export const useAllShares = createQuery<ResponseGet, VariablesGet, AxiosError>({
  primaryKey: 'topic/',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}${variables.topicId}/shares`;
    const response = await client.get(path);
    return response.data;
  },
});
