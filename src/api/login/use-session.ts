import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Variables = null;
type Response = any;

export const useSession = createMutation<Response, Variables, AxiosError>({
  mutationFn: async () =>
    client({
      url: 'auth/session',
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    }).then((response) => response.data),
});
