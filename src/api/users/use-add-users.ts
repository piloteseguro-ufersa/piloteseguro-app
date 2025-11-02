import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Variables = {
  name: string;
  email: string;
  password: string;
};

type Response = {
  message: string;
};

export const useAddUser = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});
