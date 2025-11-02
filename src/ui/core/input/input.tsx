import Ionicons from '@expo/vector-icons/Ionicons';
import { styled, useColorScheme } from 'nativewind';
import * as React from 'react';
import type { TextInput, TextInputProps } from 'react-native';
import { StyleSheet } from 'react-native';
import { TextInput as NTextInput } from 'react-native';

import { isRTL } from '@/core';

import colors from '../../theme/colors';
import { Text } from '../text';
import { TouchableOpacity } from '../touchable-opacity';
import { View } from '../view';

const STextInput = styled(NTextInput);

export interface NInputProps extends TextInputProps {
  label?: string;
  disabled?: boolean;
  error?: string;
}

export const Input = React.forwardRef<TextInput, NInputProps>((props, ref) => {
  const { label, error, ...inputProps } = props;
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [hidePass, setHidePass] = React.useState(false);
  const [isFocussed, setIsFocussed] = React.useState(false);
  const onBlur = React.useCallback(() => setIsFocussed(false), []);
  const onFocus = React.useCallback(() => setIsFocussed(true), []);

  const borderColor = error
    ? 'border-neutral-400'
    : isFocussed
    ? isDark
      ? 'border-white'
      : 'border-neutral-500'
    : isDark
    ? 'border-charcoal-700'
    : 'border-neutral-400';

  const bgColor = isDark ? 'bg-charcoal-800' : 'bg-white';
  const textDirection = isRTL ? 'text-right' : 'text-left';
  return (
    <View className="mb-4">
      {label && (
        <Text
          variant="md"
          className={error ? '' : isDark ? 'text-charcoal-100' : 'text-black'}
        >
          {label}
        </Text>
      )}
      <View>
        <STextInput
          testID="STextInput"
          ref={ref}
          placeholderTextColor={colors.neutral[400]}
          className={`mt-0 border-[0.8px] py-3 px-2 ${borderColor} rounded-lg ${bgColor} text-[16px] ${textDirection} dark:text-charcoal-100`}
          onBlur={onBlur}
          onFocus={onFocus}
          {...inputProps}
          autoComplete="off"
          autoCorrect={false}
          spellCheck={false}
          secureTextEntry={
            inputProps.secureTextEntry && !hidePass ? true : false
          }
          style={StyleSheet.flatten([
            { writingDirection: isRTL ? 'rtl' : 'ltr' },
          ])}
        />
        {inputProps.secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setHidePass(!hidePass)}
            className="absolute right-2 top-[10px]"
          >
            <Ionicons
              name={!hidePass ? 'eye-outline' : 'eye-off-outline'}
              size={25}
            />
          </TouchableOpacity>
        ) : null}
      </View>
      {error && <Text variant="error">{error}</Text>}
    </View>
  );
});
