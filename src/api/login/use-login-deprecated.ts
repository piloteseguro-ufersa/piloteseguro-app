import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';
//import type { Token } from './types';

type Variables = {
  email: string;
  password: string;
  csrfToken: string;
  json: boolean;
};
type Response = any;

// @deprecated
export const useLoginDeprecated = createMutation<
  Response,
  Variables,
  AxiosError
>({
  mutationFn: async (variables) =>
    client({
      url: 'auth/callback/credentials',
      method: 'POST',
      data: variables,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    }).then((response) => {
      return { data: response.data, header: response.headers };
    }),
});
