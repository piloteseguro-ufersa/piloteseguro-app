import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import type { Option } from '@/ui';

import { client } from '../common';

type Response = Option[];
type Variables = void; // as react-query-kit is strongly typed, we need to specify the type of the variables as void in case we don't need them
type OptionItem = {
  id: string;
  label: string;
  value: string;
};

export const useStates = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'state',
  queryFn: async ({ queryKey: [primaryKey] }) => {
    // busco os estados na api
    const allStates = await client.get(`${primaryKey}`);

    // formato para o modelo usado no select
    const formatedStates = allStates.data.map((state: any) => {
      const stateItem: OptionItem = {
        id: state.id,
        value: state.id,
        label: state.abbreviation,
      };
      return stateItem;
    });
    return formatedStates;
  },
});
