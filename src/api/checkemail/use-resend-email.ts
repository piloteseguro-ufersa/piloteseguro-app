import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Variables = {
  email: string;
};

type Response = any;

export const useResendEmail = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'mail/send-confirmation',
      method: 'POST',
      data: variables,
    })
      .then((response) => response.data)
      .catch(() => {}),
});
