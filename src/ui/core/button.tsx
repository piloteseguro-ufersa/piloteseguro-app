import React from 'react';
import type { TouchableOpacityProps } from 'react-native';

import { ActivityIndicator } from './activity-indicator';
import { Text } from './text';
import { TouchableOpacity } from './touchable-opacity';

type Variant = {
  container: string;
  label: string;
  indicator: string;
};
type VariantName =
  | 'defaults'
  | 'primary'
  | 'outline'
  | 'secondary'
  | 'outline_secondary'
  | 'outline_tertiary'
  | 'outline_quaternary'
  | 'outline_quinary'
  | 'new'
  | 'newc'
  | 'newScore';
type BVariant = {
  [key in VariantName]: Variant;
};

export const buttonVariants: BVariant = {
  defaults: {
    container:
      'flex-row items-center justify-center rounded-full px-12 py-3 my-2',
    label: 'text-[16px] font-medium text-white',
    indicator: 'text-white h-[30px]',
  },
  primary: {
    container: 'bg-black',
    label: '',
    indicator: 'text-white',
  },
  new: {
    container: 'bg-white py-1 px-2',
    label: 'text-[12px] text-blue-400',
    indicator: 'text-blue-400',
  },
  newc: {
    container: 'bg-green-500 py-1 px-2',
    label: 'text-[12px]',
    indicator: 'text-white',
  },
  newScore: {
    container: 'w-[8vh] rounded-xl border border-gray-300 p-2',
    label: 'text-green-600',
    indicator: 'text-green-600',
  },
  secondary: {
    container: 'bg-[#FECE48] py-1 px-2',
    label: 'text-[12px] text-black',
    indicator: 'text-white',
  },
  outline: {
    container: 'border border-neutral-400',
    label: 'text-black dark:text-charcoal-100',
    indicator: 'text-black',
  },
  outline_secondary: {
    container: 'border border-neutral-400',
    label: 'text-blue-400 dark:text-charcoal-100',
    indicator: 'text-blue-400',
  },
  outline_tertiary: {
    container: 'border border-neutral-400',
    label: 'text-white dark:text-charcoal-100',
    indicator: 'text-white',
  },
  outline_quaternary: {
    container: 'border border-neutral-400',
    label: 'text-gray-400 dark:text-charcoal-100',
    indicator: 'text-gray-400',
  },
  outline_quinary: {
    container: 'border border-gray-200',
    label: 'text-yellow-500 dark:text-charcoal-100',
    indicator: 'text-yellow-500',
  },
};

interface Props extends TouchableOpacityProps {
  variant?: VariantName;
  label?: string;
  loading?: boolean;
}

export const Button = ({
  label,
  loading = false,
  variant = 'primary',
  disabled = false,
  ...props
}: Props) => {
  return (
    <TouchableOpacity
      disabled={disabled || loading}
      className={`
     ${buttonVariants.defaults.container}
     ${buttonVariants[variant].container}
     ${disabled ? 'opacity-50' : ''}
    `}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          className={`
          ${buttonVariants.defaults.indicator}
           ${buttonVariants[variant].indicator}
          `}
        />
      ) : (
        <Text
          className={`
          ${buttonVariants.defaults.label}
           ${buttonVariants[variant].label}
          `}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};
