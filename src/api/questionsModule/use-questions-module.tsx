import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';

type Variables = { moduleId: string } | any;
type Response = any;

export const useQuestionsModule = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'module',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    return await client
      .get(`${primaryKey}/${variables.moduleId}/questions`)
      .then((response) => response.data);
  },
});
