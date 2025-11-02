import { styled } from 'nativewind';
import React from 'react';
import { Text as NText } from 'react-native';

const SText = styled(NText);

type Props = {
  className?: string;
  text: string;
  onPress: () => void;
};

export const Link = ({ className, text, onPress }: Props) => {
  return (
    <SText
      suppressHighlighting={true}
      className={`text-base ${className}`}
      onPress={() => onPress()}
    >
      {text}
    </SText>
  );
};
