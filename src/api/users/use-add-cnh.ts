import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Variables = {
  form: any;
};

type Response = {
  message: string;
};

export const addCnh = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user/upload/cnh',
      method: 'POST',
      data: variables,
      headers: { 'Content-Type': 'multipart/form-data' },
    })
      .then((response) => response.data)
      .catch(() => {}),
});

export const addAdressProof = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user/upload/address-proof',
      method: 'POST',
      data: variables,
      headers: { 'Content-Type': 'multipart/form-data' },
    })
      .then((response) => response.data)
      .catch(() => {}),
});

export const addASelfie = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'user/upload/profile-image',
      method: 'POST',
      data: variables,
      headers: { 'Content-Type': 'multipart/form-data' },
    })
      .then((response) => response.data)
      .catch(() => {}),
});
