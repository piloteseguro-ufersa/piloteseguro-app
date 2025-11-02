/* eslint-disable max-lines-per-function */
import { useNavigation } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import * as z from 'zod';

import type { User } from '@/core/auth/utils';
import { ScrollView } from '@/ui';
import { Button, Link, View } from '@/ui';

import { AdressDataForm } from './adress-data-form';
import { EditFormHeader } from './edit-profile-header';
import { PersonalDataForm } from './personal-data-form';
import { SelfieDataForm } from './selfie-data-form';

const schema = z.object({
  name: z.string().optional(),
  tel: z.string().optional(),
  logradouro: z.string().optional(),
});

export type FormType = z.infer<typeof schema>;

export type EditFormProps = {
  onSubmit?: SubmitHandler<FormType>;
  user: User;
};

export const EditProfileForm = ({
  onSubmit = () => {},
  user,
}: EditFormProps) => {
  const scrollViewRef: any = useRef(null);
  //const tokenLocalStorage = getToken();
  //const { user: userLocalStorage } = tokenLocalStorage;
  const [accordion, setAccordion] = useState('1');
  const { navigate } = useNavigation();

  const submit = () => {
    onSubmit({});
  };

  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: 0, y: 0, animated: true });
    }
  };

  return (
    <View className="flex-1">
      <ScrollView className="mt-8 h-full bg-white p-4" ref={scrollViewRef}>
        <EditFormHeader />

        {/** Dados pessoais do usuário */}
        <View className="">
          <PersonalDataForm
            user={user}
            accordion={accordion}
            setAccordion={setAccordion}
            scrollToTop={scrollToTop}
          />
        </View>

        {/** Dados do endereço do usuário */}
        <View>
          <AdressDataForm
            user={user}
            accordion={accordion}
            setAccordion={setAccordion}
          />
        </View>

        {/** Dados dos documentos do usuário 
         * 
         *   <View>
          <DocsDataForm
            user={user}
            accordion={accordion}
            setAccordion={setAccordion}
          />
        </View>
         * 
        */}

        {/** Dados dos documentos do usuário */}
        <View>
          <SelfieDataForm
            user={user}
            accordion={accordion}
            setAccordion={setAccordion}
          />
        </View>

        <View className="mb-36">
          <Button
            testID="login-button"
            label="ALTERAR DADOS"
            onPress={submit}
            variant="secondary"
          />
          <Link
            className="mx-auto mb-8 font-semibold text-blue-900"
            text="Voltar"
            onPress={() => {
              navigate('Profile');
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
};
