import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Variables = {
  email: string;
  code: string;
  newPassword: string;
};

type Response = {
  message: string;
};

export const useResetPassword = createMutation<Response, Variables, AxiosError>(
  {
    mutationFn: async (variables) =>
      client({
        url: 'user/update-password',
        method: 'POST',
        data: variables,
      }).then((response) => response.data),
  }
);
