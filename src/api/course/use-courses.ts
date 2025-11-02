import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';
import type { Courses } from './types';

type Response = Courses;
type Variables = void; // as react-query-kit is strongly typed, we need to specify the type of the variables as void in case we don't need them

export const useCourses = createQuery<Response, Variables, AxiosError>({
  primaryKey: 'course/',
  queryFn: ({ queryKey: [primaryKey] }) => {
    return client.get(`${primaryKey}`).then((response) => response.data);
  },
});
