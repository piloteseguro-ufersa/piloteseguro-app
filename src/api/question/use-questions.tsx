import type { AxiosError } from 'axios';
import { createMutation, createQuery } from 'react-query-kit';

import { client } from '../common';

type Variables = { moduleId: string } | any;
type Response = any;

export const useQuestions = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'module',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    return await client
      .get(`${primaryKey}/${variables.moduleId}/questionnaire`)
      .then((response) => response.data);
  },
});

export const useFinishQuestions = createMutation<
  Response,
  Variables,
  AxiosError
>({
  mutationFn: async (variables) =>
    client({
      url: 'user/questionnaire/end-questionnaire',
      method: 'POST',
      data: variables,
    })
      .then((response) => response.data)
      .catch((error) => console.log(error)),
});

type VariablesSaveAnswer = {
  choiceId: any;
};

export const useSaveAnswerUnique = createMutation<
  Response,
  VariablesSaveAnswer,
  AxiosError
>({
  mutationFn: async (variables) =>
    client({
      url: 'user/answer',
      method: 'POST',
      data: variables,
    })
      .then((response) => response.data)
      .catch((error) => console.log(error)),
});
