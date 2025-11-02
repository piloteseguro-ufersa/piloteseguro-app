import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function NoIconModule() {
  return (
    <Svg width={36} height={36} viewBox="0 0 36 36" fill="none">
      <Path
        d="M35.5 4.025L31.975.5 18 14.475 4.025.5.5 4.025 14.475 18 .5 31.975 4.025 35.5 18 21.525 31.975 35.5l3.525-3.525L21.525 18 35.5 4.025z"
        fill="#D9D9D9"
      />
    </Svg>
  );
}

export default NoIconModule;
