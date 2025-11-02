import { styled, useColorScheme } from 'nativewind';
import * as React from 'react';
import type { TextInput, TextInputProps } from 'react-native';
import MaskInput from 'react-native-mask-input';

import { isRTL } from '@/core';

import colors from '../../theme/colors';
import { Text } from '../text';
import { View } from '../view';

const STextInput = styled(MaskInput);

export interface NInputPropsMask extends TextInputProps {
  label?: string;
  disabled?: boolean;
  error?: string;
  mask: any;
}

export const InputMask = React.forwardRef<TextInput, NInputPropsMask>(
  (props, ref) => {
    const { label, error, ...inputProps } = props;
    const { colorScheme } = useColorScheme();
    const isDark = colorScheme === 'dark';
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
          />
        </View>
        {error && <Text variant="error">{error}</Text>}
      </View>
    );
  }
);
