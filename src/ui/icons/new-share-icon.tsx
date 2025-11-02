import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function NewShareIcon(props: any) {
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
        d="M24.835 18.333a2.167 2.167 0 100-4.333 2.167 2.167 0 000 4.333zM16.167 23.389a2.167 2.167 0 100-4.333 2.167 2.167 0 000 4.333zM24.835 28.445a2.167 2.167 0 100-4.334 2.167 2.167 0 000 4.334zM17.973 22.306l5.055 2.888m0-7.944l-5.055 2.889"
        stroke="#FCFCFC"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default NewShareIcon;
