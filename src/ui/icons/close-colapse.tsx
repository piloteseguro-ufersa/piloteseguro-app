import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function CloseColapse() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.5 15l6-6 6 6"
        stroke="#231F20"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default CloseColapse;
