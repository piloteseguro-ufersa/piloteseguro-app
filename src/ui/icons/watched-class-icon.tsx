import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function WatchedClassesIcon(props: any) {
  return (
    <Svg width={42} height={42} viewBox="0 0 42 42" fill="none" {...props}>
      <Circle
        cx={21}
        cy={21}
        r={18.5}
        fill="#55ACEE"
        stroke="#D6EBFB"
        strokeWidth={5}
      />
      <Path
        d="M12 21a9 9 0 1018 0 9 9 0 00-18 0z"
        stroke="#FCFCFC"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M21 16v5l3 3"
        stroke="#FCFCFC"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default WatchedClassesIcon;
