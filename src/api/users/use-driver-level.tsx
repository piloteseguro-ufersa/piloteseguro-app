import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';
//import type { Courses } from './types';

type Response = any;
type Variables = any;

export const useDriverLevel = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'user/driverLevel',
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
