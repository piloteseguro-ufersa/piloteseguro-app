/* eslint-disable max-lines-per-function */
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useEffect, useState } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { useStates } from '@/api';
import { useCities } from '@/api/city';
import { useEditUser } from '@/api/users';
import type { User } from '@/core/auth/utils';
import { getToken, setToken } from '@/core/auth/utils';
import { ControlledSelect, TouchableOpacity } from '@/ui';
import { Button, Text, View } from '@/ui';
import Check from '@/ui/icons/check';
import CloseColapse from '@/ui/icons/close-colapse';
import NotCheck from '@/ui/icons/not-check';
import OpenColapse from '@/ui/icons/open-colapse';

const schema = z.object({
  state: z.string({ required_error: 'Uf: campo obrigatório' }).optional(),
  cityId: z.string({ required_error: 'Cidade: campo obrigatório' }),
});

export type FormType = z.infer<typeof schema>;

export type EditFormProps = {
  onSubmit?: SubmitHandler<FormType>;
  user: User;
  accordion: any;
  setAccordion: any;
};

export const AdressDataForm = ({
  user,
  accordion,
  setAccordion,
}: EditFormProps) => {
  // obtendo a rota de editar os dados do usuário
  const { mutate: editUser, isLoading } = useEditUser();
  const { data: allStates } = useStates();

  const [openColpase, setOpenColapse] = useState(true);
  const [selectedState, setSelectedState] = useState('');
  const { data: allCities } = useCities({
    variables: { state: selectedState },
  });
  const [check, setCheck] = useState(false);
  const { handleSubmit, control, setValue, getValues } = useForm<FormType>({
    resolver: zodResolver(schema),
  });

  /**
  const consultarCEP = async () => {
    const cep = getValues('zipCode');
    const cepSemPontuacao = cep.replace(/[.-]/g, '');
    try {
      const response = await fetch(
        `https://viacep.com.br/ws/${cepSemPontuacao}/json`
      );
      const json = await response.json();
      console.log(json);
      setValue('street', json.logradouro);
      setValue('district', json.bairro);
      setValue('addressComplement', json.complemento);
      const state: any = allStates?.find((s) => s.label === json.uf);
      setSelectedState(state.id);
      setValue('state', state.id);
      setValue('cityId', json.ibge);
    } catch (error) {
      console.error(error);
    }
  };
 */

  useEffect(() => {
    /**
    if (user.zipCode) {
      setCheck(true);
      setValue('zipCode', user.zipCode);
    }
    if (user.addressNumber)
      setValue('addressNumber', user.addressNumber.toString());
    if (user.addressComplement)
      setValue('addressComplement', user.addressComplement);
    if (user.district) setValue('district', user.district);
    if (user.street) setValue('street', user.street);
   */

    if (user.city) {
      setSelectedState(user.city.state.id);
      setValue('state', user.city.state.id);
      setValue('cityId', user.city.id);
      setCheck(true);
    }
  }, [setValue, user.city]);

  const submit = (data: FormType) => {
    const idCidade = getValues('cityId');
    const idEstado = getValues('state');

    // save data on admin
    editUser({
      ...data,
      stateId: idEstado,
      addressNumber: 0,
    });

    const cityescolhida: any = allCities?.find((c: any) => c.id === idCidade);
    const estadoEscolhido: any = allStates?.find((e: any) => e.id === idEstado);

    // save data on local storage
    const token = getToken();
    token.user = {
      ...token.user,
      //zipCode: data.zipCode,
      //street: data.street,
      //addressNumber: data.addressNumber,
      //addressComplement: data.addressComplement,
      //district: data.district,
      city: {
        id: cityescolhida.id,
        name: cityescolhida.label,
        state: {
          abbreviation: estadoEscolhido.label,
          id: estadoEscolhido.id,
          name: '',
        },
      },
    };

    setToken(token);

    // set icon ckeck
    setCheck(true);
    setOpenColapse(false);
    setAccordion('4');
  };

  return (
    <View>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {
          if (accordion === '2') {
            setAccordion('0');
          } else {
            setAccordion('2');
          }
          setOpenColapse(!openColpase);
        }}
      >
        <View className="flex flex-row items-center justify-between">
          <View className="flex flex-row items-center justify-center">
            {check ? <Check /> : <NotCheck />}
            <Text variant="xl" className="ml-4 font-semibold">
              ENDEREÇO
            </Text>
          </View>
          <View className="w-22 h-22 flex items-center justify-center">
            {!openColpase ? <OpenColapse /> : <CloseColapse />}
          </View>
        </View>
      </TouchableOpacity>
      {accordion === '2' ? (
        <View className="my-4">
          <ControlledSelect
            control={control}
            name="state"
            value={selectedState}
            options={allStates}
            label="* Estado"
            onSelect={(data: any) => {
              setSelectedState(data);
              setValue('state', data);
            }}
          />
          <ControlledSelect
            disabled={selectedState ? false : true}
            control={control}
            name="cityId"
            options={allCities}
            label="* Cidade"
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
