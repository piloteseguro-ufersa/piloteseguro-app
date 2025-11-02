import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';
import type { Comment } from './types';

type Variables = Comment;
type Response = any;

export const useAddComment = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user/comment',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});
