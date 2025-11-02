import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';
import type { Like } from './types';

type Variables = { title: string; body: string; userId: number };
type Response = Like;

export const useAddLike = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user/like',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});
