import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import type { Option } from '@/ui';

import { client } from '../common';

type Response = Option[];
type Variables = { state: string | null }; // as react-query-kit is strongly typed, we need to specify the type of the variables as void in case we don't need them
type OptionItem = {
  id: string;
  label: string;
  value: string;
};

export const useCities = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'city',
  queryFn: async ({ queryKey: [primaryKey, variables] }) => {
    const path = `${primaryKey}?uf=${variables.state}`;
    try {
      const citiesState = await client.get(path);
      const cities = citiesState.data.map((city: any) => {
        const cityItem: OptionItem = {
          id: city.id,
          value: city.id,
          label: city.name,
        };
        return cityItem;
      });
      return cities;
    } catch (error) {
      return [];
    }
  },
});
