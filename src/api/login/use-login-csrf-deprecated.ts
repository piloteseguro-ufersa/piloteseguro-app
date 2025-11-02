import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';
import type { CSRFToken } from './types';

type Variables = { email: string; password: string };
type Response = CSRFToken;

// @deprecated
export const useLoginCSRF = createMutation<Response, Variables, AxiosError>({
  mutationFn: async () =>
    client({
      url: 'auth/csrf',
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    }).then((response) => response.data),
});

/**
    // obtem o tokem csrf do auth js
    loginCSRF(data, {
      onSuccess: (responseData) => {
        const credentials = {
          ...data,
          csrfToken: responseData.csrfToken,
          json: true,
        };
        // rota de login, valida as credenciais
        login(credentials, {
          onSuccess: (responseLogin) => {
            if (responseLogin.header['set-cookie']) {
              let cookie = responseLogin.header['set-cookie'];
              // rota para obter as informações do usuário logado no auth js
              session(null, {
                onSuccess: (response) => {
                  // salva os dados do usuário no storage do smart phone
                  setIsLoading(false);
                  signIn({
                    access: cookie[0],
                    refresh: 'refresh-token',
                    user: {
                      id: response.user.id,
                      name: response.user.name,
                      email: response.user.email,
                    },
                  });
                },
              });
            } else {
              setIsLoading(false);

              const url = responseLogin.data.url;

              const sizeUrl = url.length;

              const error = url.substring(sizeUrl - 12, sizeUrl);
              if (error === 'PENDING_USER') {
                navigate('CheckEmail');
              } else {
                toast.show('O e-mail ou senha estão errados !', {
                  type: 'danger',
                  duration: 4000,
                });
              }
            }
          },
          onError: (error) => {
            console.log(error.toJSON());
            showErrorMessage('Erro ao efetuar o login');
          },
        });
      },
      onError: (error) => {
        console.log(error.toJSON());
        showErrorMessage('Erro na autenticação');
      },
    });
     */
