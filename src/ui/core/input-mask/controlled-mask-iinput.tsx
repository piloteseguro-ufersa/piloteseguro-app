import * as React from 'react';
import type {
  Control,
  FieldValues,
  Path,
  RegisterOptions,
} from 'react-hook-form';
import { useController } from 'react-hook-form';

import type { NInputPropsMask } from './input-mask';
import { InputMask } from './input-mask';

type TRule = Omit<
  RegisterOptions,
  'valueAsNumber' | 'valueAsDate' | 'setValueAs'
>;

export type RuleTypeMask<T> = { [name in keyof T]: TRule };
export type InputControllerTypeMask<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  rules?: TRule;
  mask: any;
};

interface ControlledInputProps<T extends FieldValues>
  extends NInputPropsMask,
    InputControllerTypeMask<T> {}

// only used with react-hook-form
export function ControlledInputMask<T extends FieldValues>(
  props: ControlledInputProps<T>
) {
  const { name, control, rules, mask, ...inputProps } = props;

  const { field, fieldState } = useController({ control, name, rules });
  return (
    <InputMask
      ref={field.ref}
      autoCapitalize="none"
      onChangeText={field.onChange}
      value={field.value as string}
      mask={mask}
      {...inputProps}
      error={fieldState.error?.message}
    />
  );
}
