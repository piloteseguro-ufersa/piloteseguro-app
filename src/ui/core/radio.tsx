import { styled } from 'nativewind';
import React from 'react';
import { Text as NNText } from 'react-native';

import OffRadioIcon from '../icons/off-radio';
import OnRadioIcon from '../icons/on-radio';
import { TouchableOpacity } from './touchable-opacity';
import { View } from './view';

const SText = styled(NNText);

type Props = {
  options: any;
  title: string;
  selectedOption: any;
  setSelectedOption: any;
};

export const Radio = ({
  options,
  title,
  selectedOption,
  setSelectedOption,
}: Props) => {
  return (
    <View className="mb-2">
      <View>
        <View className="mb-2">
          <SText className="text-base">* {title}</SText>
        </View>
        {options.map((o: any) => (
          <View key={o.value} className="flex flex-row items-center gap-2">
            <TouchableOpacity
              onPress={() =>
                setSelectedOption({ value: o.value, label: o.label })
              }
            >
              {selectedOption.value === o.value ? (
                <OnRadioIcon />
              ) : (
                <OffRadioIcon />
              )}
            </TouchableOpacity>
            <SText className="text-lg">{o.label}</SText>
          </View>
        ))}
      </View>
    </View>
  );
};
