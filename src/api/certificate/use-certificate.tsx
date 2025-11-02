import type { AxiosError } from 'axios';
import { createMutation, createQuery } from 'react-query-kit';

import { client } from '../common';

type Response = {
  message: string;
};

type Variables = {
  cpf: string;
};

export const useCertificate = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user/certificate',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});

export const useIsCertificate = createQuery<Response, void, AxiosError>({
  primaryKey: 'user/certificate',
  queryFn: async ({ queryKey: [primaryKey] }) => {
    return await client.get(`${primaryKey}`).then((response) => response.data);
  },
});
