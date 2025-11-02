import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Variables = {
  name?: string;
  email?: string;
  password?: string;
  cpf?: string;
  cnh?: string;
  birthDate?: string;
  telephone?: string;
  zipCode?: string;
  street?: string;
  addressNumber?: number;
  addressComplement?: string;
  district?: string;
  state?: string;
  cityId?: string;
  stateId?: string;
  accident?: boolean;
};

type Response = {
  message: string;
};

export const useEditUser = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user',
      method: 'PUT',
      data: variables,
    }).then((response) => response.data),
});
