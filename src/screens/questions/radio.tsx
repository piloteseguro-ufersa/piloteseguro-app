import React from 'react';

import { Text, TouchableOpacity, View } from '@/ui';
const Radio = ({ options, chooseOption, setChooseOption }: any) => {
  return (
    <View>
      <View className="mt-4 flex flex-col">
        {options.map((option: any) => {
          return (
            <View key={option.id} className="mb-4">
              <TouchableOpacity
                className={`rounded-xl border border-gray-500 p-2 py-3 ${
                  chooseOption === option.id
                    ? 'border-blue-500 bg-blue-200'
                    : 'bg-white'
                }`}
                onPress={() => {
                  setChooseOption(option.id);
                }}
              >
                <Text
                  className={`${
                    chooseOption === option.id
                      ? 'text-balck font-semibold'
                      : 'text-gray-500'
                  } text-xs`}
                >
                  {option.text}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default Radio;
