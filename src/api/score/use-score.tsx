/* eslint-disable unused-imports/no-unused-vars */
import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Variables = any;
type Response = any;

export const useScore = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'user/score?moduleId=',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    return await client
      .get(`${primaryKey}${variables.moduleId}`)
      .then((response) => response.data)
      .catch((error) => console.log(error));
  },
});

export const useSaveScore = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user/score',
      method: 'POST',
      data: variables,
    })
      .then((response) => response.data)
      .catch((error) => console.log(error)),
});

export const useTotalScore = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'user/score/total',
  queryFn: async ({ queryKey: [primaryKey] }) => {
    return await client
      .get(`${primaryKey}`)
      .then((response) => response.data)
      .catch((error) => console.log(error));
  },
});

export const useTotalResponses = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'user/score/question',
  queryFn: async ({ queryKey: [primaryKey] }) => {
    return await client
      .get(`${primaryKey}`)
      .then((response) => response.data)
      .catch((error) => console.log(error));
  },
});

export const useUserScoreCityState = createQuery<
  Response,
  Variables,
  AxiosError
>({
  primaryKey: 'score',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    return await client
      .get(`${primaryKey}?cityId=${variables.city}&stateId=${variables.state}`)
      .then((response) => (response.data ? response.data : null))
      .catch((error) => console.log(error));
  },
});

export const useRankingPositionLocally = createQuery<
  Response,
  Variables,
  AxiosError
>({
  primaryKey: 'user/ranking/city',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    return await client
      .get(`${primaryKey}`)
      .then((response) => (response.data ? response.data : null))
      .catch((error) => console.log(error));
  },
});

export const useRankingPositionRegion = createQuery<
  Response,
  Variables,
  AxiosError
>({
  primaryKey: 'user/ranking/state',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    return await client
      .get(`${primaryKey}`)
      .then((response) => (response.data ? response.data : null))
      .catch((error) => console.log(error));
  },
});
