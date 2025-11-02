import { getItem, removeItem, setItem } from '@/core/storage';

const TOKEN = 'token';

export type User = {
  id: number;
  name: string;
  email: string;
  cnh?: string;
  telephone?: string;
  gender?: string;
  cpf?: string;
  birthDate?: string;
  zipCode?: string;
  street?: string;
  addressNumber?: string;
  addressComplement?: string;
  district?: string;
  city?: any;
  imageCnh?: any;
  imageResidence?: any;
  avatar?: any;
  accident?: any;
};

export type TokenType = {
  access: string;
  refresh: string;
  user: User;
};

export const getToken = () => getItem<TokenType>(TOKEN);
export const removeToken = () => removeItem(TOKEN);
export const setToken = (value: TokenType) => setItem<TokenType>(TOKEN, value);
