import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';

type Response = any;

export const useUserPremioSeason = createQuery<Response, void, AxiosError>({
  primaryKey: '/user/premio',
  queryFn: async ({ queryKey: [primaryKey] }) => {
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
