import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function ArrayClassIcon(props: any) {
  return (
    <Svg width={34} height={33} viewBox="0 0 34 33" fill="none" {...props}>
      <Path d="M33 16.497a16 16 0 11-32 0 16 16 0 0132 0z" stroke="#3B88C3" />
      <Path
        d="M24.378 16.497L13.3 9.112v14.77l11.077-7.385z"
        stroke="#3B88C3"
      />
    </Svg>
  );
}

export default ArrayClassIcon;
