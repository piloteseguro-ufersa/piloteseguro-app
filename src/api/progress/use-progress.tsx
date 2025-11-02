import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';
import { createQuery } from 'react-query-kit';

import { client } from '../common';

type Variables = { topicId: string } | any;
type Response = any;

export const useStartProgress = createMutation<Response, Variables, AxiosError>(
  {
    mutationFn: async (variables) =>
      client({
        url: 'user/progress/start-topic',
        method: 'POST',
        data: variables,
      })
        .then((response) => response.data)
        .catch((error) => console.log(error)),
  }
);

export const useFinishProgress = createMutation<
  Response,
  Variables,
  AxiosError
>({
  mutationFn: async (variables) =>
    client({
      url: 'user/progress/end-topic',
      method: 'POST',
      data: variables,
    })
      .then((response) => response.data)
      .catch((error) => console.log(error)),
});

export const useCheckedTopics = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'user/progress/finalized',
  queryFn: async ({ queryKey: [primaryKey] }) => {
    return await client.get(`${primaryKey}`).then((response) => response.data);
  },
});

export const usePerCentCheckedTopics = createQuery<
  Response,
  Variables,
  AxiosError
>({
  primaryKey: 'user/progress/percent-finalized',
  queryFn: async ({ queryKey: [primaryKey] }) => {
    return await client.get(`${primaryKey}`).then((response) => response.data);
  },
});

export const useProgressTopics = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'user/progress',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    return await client
      .get(`${primaryKey}?moduleId=${variables.id}`)
      .then((response) => response.data);
  },
});
