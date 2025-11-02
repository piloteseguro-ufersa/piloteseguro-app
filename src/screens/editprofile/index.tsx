/* eslint-disable unused-imports/no-unused-vars */
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';

import type { User } from '@/core/auth/utils';
import { getToken } from '@/core/auth/utils';
import { useSoftKeyboardEffect } from '@/core/keyboard';
import { FocusAwareStatusBar } from '@/ui';

import type { EditFormProps } from './edit-profile-form';
import { EditProfileForm } from './edit-profile-form';
export const EditProfile = () => {
  useSoftKeyboardEffect();
  const [user, setUser] = useState<User>(getToken().user);
  const { navigate } = useNavigation();

  const onSubmit: EditFormProps['onSubmit'] = (data) => {
    setUser(getToken().user);
    navigate('Modules');
  };

  return (
    <>
      <FocusAwareStatusBar />
      <EditProfileForm onSubmit={onSubmit} user={user} />
    </>
  );
};
