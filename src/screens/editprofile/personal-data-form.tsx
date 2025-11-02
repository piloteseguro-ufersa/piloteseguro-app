/* eslint-disable max-lines-per-function */
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useEffect, useState } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { useEditUser } from '@/api/users';
import { getToken, setToken, type User } from '@/core/auth/utils';
import type { Option } from '@/ui';
import {
  ControlledInput,
  ControlledInputMask,
  ControlledSelect,
  TouchableOpacity,
} from '@/ui';
import { Button, Text, View } from '@/ui';
import Check from '@/ui/icons/check';
import CloseColapse from '@/ui/icons/close-colapse';
import NotCheck from '@/ui/icons/not-check';
import OpenColapse from '@/ui/icons/open-colapse';
import { getDate } from '@/utils/utils';
const schema = z.object({
  name: z.string(),
  email: z.string(),
  telephone: z.string({ required_error: 'Tel: campo obirgatório' }),
  birthDate: z.string({
    required_error: 'Data de Nascimento: campo obirgatório',
  }),
  gender: z.string({ required_error: 'Gênero: campo obirgatório' }),
});

export type FormType = z.infer<typeof schema>;

export type EditFormProps = {
  onSubmit?: SubmitHandler<FormType>;
  user: User;
  accordion: any;
  setAccordion: any;
  scrollToTop: any;
};

const genres: Option[] = [
  { value: 'm', label: 'Masculino' },
  { value: 'f', label: 'Feminino' },
];

export const PersonalDataForm = ({
  user,
  accordion,
  setAccordion,
  scrollToTop,
}: EditFormProps) => {
  const { mutate: editUser, isLoading } = useEditUser();
  const [openColpase, setOpenColapse] = useState(true);
  const [check, setCheck] = useState(false);
  const { handleSubmit, control, setValue } = useForm<FormType>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    setValue('name', user.name);
    setValue('email', user.email);

    if (user.telephone) setValue('telephone', user.telephone);
    if (user.birthDate) setValue('birthDate', user.birthDate);
    if (user.telephone && user.birthDate) {
      setCheck(true);
    }
  }, [
    setValue,
    user.birthDate,
    user.email,
    user.name,
    user.telephone,
    user.gender,
  ]);

  const submit = (data: FormType) => {
    // save data on admin
    editUser({ ...data, birthDate: getDate(data.birthDate) });

    // save data on local storage
    const token = getToken();
    token.user = {
      ...token.user,
      ...data,
    };
    setToken(token);

    // set icon ckeck
    setCheck(true);
    setOpenColapse(false);
    setAccordion('2');
    scrollToTop();
  };

  return (
    <View>
      <TouchableOpacity
        activeOpacity={1}
        className=""
        onPress={() => {
          if (accordion === '1') {
            setAccordion('0');
          } else {
            setAccordion('1');
          }
          setOpenColapse(!openColpase);
        }}
      >
        <View className="flex flex-row items-center justify-between">
          <View className="flex flex-row items-center justify-center">
            {check ? <Check /> : <NotCheck />}
            <Text variant="xl" className="ml-4 font-semibold">
              DADOS BÁSICOS
            </Text>
          </View>
          <View className="w-22 h-22 flex items-center justify-center">
            {openColpase ? <OpenColapse /> : <CloseColapse />}
          </View>
        </View>
      </TouchableOpacity>
      {accordion === '1' ? (
        <View className="mb-4">
          <ControlledInput
            testID="name-input"
            control={control}
            name="name"
            label="* Nome Completo"
            placeholder="Ex: Francisco Alves Lima"
          />
          <ControlledInput
            editable={false}
            testID="email-input"
            control={control}
            name="email"
            label="* Email"
            placeholder="Ex: email@dominio.com"
          />
          <ControlledInputMask
            testID="cpf-input"
            control={control}
            name="telephone"
            label="* Tel"
            placeholder="Ex: (XX) X XXXX-XXXX"
            mask={[
              '(',
              /\d/,
              /\d/,
              ')',
              ' ',
              /\d/,
              ' ',
              /\d/,
              /\d/,
              /\d/,
              /\d/,
              '-',
              /\d/,
              /\d/,
              /\d/,
              /\d/,
            ]}
          />
          <ControlledInputMask
            testID="birhDate-input"
            control={control}
            name="birthDate"
            label="* Data de Nascimento"
            placeholder="Ex: XX/XX/XXXXX"
            mask={[/\d/, /\d/, '/', /\d/, /\d/, '/', /\d/, /\d/, /\d/, /\d/]}
          />
          <ControlledSelect
            control={control}
            name="gender"
            options={genres}
            label="* Gênero"
          />
          <Button
            disabled={isLoading}
            loading={isLoading}
            testID="login-button"
            label="CONTINUAR"
            onPress={handleSubmit(submit)}
            variant="secondary"
          />
        </View>
      ) : null}
    </View>
  );
};
