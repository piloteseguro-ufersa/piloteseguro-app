/* eslint-disable unused-imports/no-unused-vars */
import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Path } from 'react-native-svg';

export const Settings = ({ color = '#00000', ...props }: SvgProps) => {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M11.5 1l-3 3h-4v4l-3 3 3 3v4h4l3 3 3-3h4v-4l3-3-3-3V4h-4l-3-3z"
        stroke="#3B3B3B"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <Path
        d="M11.5 14a3 3 0 100-6 3 3 0 000 6z"
        stroke="#3B3B3B"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </Svg>
  );
};
