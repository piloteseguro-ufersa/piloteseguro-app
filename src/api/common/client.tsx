//import { Env } from '@env';
import axios from 'axios';
export const client = axios.create({
  //baseURL: 'https://piloteseguro.ufersa.edu.br/api/',
  baseURL: 'https://piloteseguro.ufersa.edu.br/api/',
  //baseURL: 'http://192.168.0.6:3000/api/',
});
