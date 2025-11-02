import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';

type Response = any;
//type Variables = null;

export const useNotice = createQuery<Response, void, AxiosError>({
  primaryKey: 'notice',
  queryFn: async ({ queryKey: [primaryKey] }) => {
    const path = `${primaryKey}`;
    const response = await client.get(path);
    return response.data;
  },
});
