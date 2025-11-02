import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Response = {
  message: string;
};

export const useDeleteUser = createMutation<Response, void, AxiosError>({
  mutationFn: async () =>
    client({
      url: 'user',
      method: 'DELETE',
    }).then((response) => response.data),
});
