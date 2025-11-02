import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';
//import type { Courses } from './types';

type Response = any;
type Variables = { id: string }; // as react-query-kit is strongly typed, we need to specify the type of the variables as void in case we don't need them

export const useModules = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'course',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}/${variables.id}/modules`;
    const response = await client.get(path);
    return response.data;
  },
});
