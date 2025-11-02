import type { RouteProp as NRouteProp } from '@react-navigation/native';

export type AllStackParamList = {
  Login: undefined;
  SignUp: undefined;
  Settings: undefined;
  EditProfile: undefined;
  Profile: undefined;
  Topics: any;
  Modules: undefined;
  CheckEmail: undefined;
  Content: any;
  Questions: any;
  ForgotPassword: any;
  ResetPassword: any;
  CheckCode: any;
  Challenge: any;
};

export type RootStackParamList = AllStackParamList; //  & FooStackParamList & BarStackParamList
// very important to type check useNavigation hook
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export type RouteProp<T extends keyof RootStackParamList> = NRouteProp<
  RootStackParamList,
  T
>;
