import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Variables = {
  cityId: string;
};

type Response = any;

export const useEnrollment = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user/enrollment',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});
