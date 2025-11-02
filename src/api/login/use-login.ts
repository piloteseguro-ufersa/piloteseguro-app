import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';

type Variables = { email: string; password: string };
type Response = any;

export const useLogin = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) => {
    // get token csrf to minimaze ddos
    const token = await client.get('auth/csrf');

    // login route api
    const dataLogin = await client.post(
      'auth/callback/credentials',
      {
        ...variables,
        csrfToken: token.data.csrfToken,
        json: true,
      },
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }
    );

    // verifica os tipos de erros que podem dar, o ideal era a api gerar uma exceção
    const url = dataLogin.data.url;
    const sizeUrl = url.length;
    const pendingUser = url.substring(sizeUrl - 12, sizeUrl);
    if (pendingUser === 'PENDING_USER') {
      throw new Error('1');
    }

    const invalidCredentials = url.substring(sizeUrl - 19, sizeUrl);
    if (invalidCredentials === 'INVALID_CREDENTIALS') {
      throw new Error('2');
    }

    // obtem as informações da sessão
    const session = await client.get('auth/session');

    // obtem todos os dados do usuário
    const completeUser = await client.get('user/me');
    // retorna os valores da rota
    return {
      header: dataLogin.headers,
      session: session.data,
      user: completeUser.data,
    };
  },
});
