import { useMMKVString } from 'react-native-mmkv';

import { storage } from '../storage';

const FIRST_TIME_SCREEN = 'Login';

export const useFirstTimeScreen = () => {
  const [firstTimeScreen, setFirstTimeScreen] = useMMKVString(
    FIRST_TIME_SCREEN,
    storage
  );
  if (firstTimeScreen === undefined) {
    return ['Login', setFirstTimeScreen] as const;
  }
  return [firstTimeScreen, setFirstTimeScreen] as const;
};
