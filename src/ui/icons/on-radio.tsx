import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function OnRadioIcon() {
  return (
    <Svg width="30px" height="30px" viewBox="0 0 24 24" fill="none">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 19.5a7.5 7.5 0 100-15 7.5 7.5 0 000 15zm0 1.5a9 9 0 100-18 9 9 0 000 18z"
        fill="#000000"
      />
      <Circle cx={12} cy={12} r={5.25} fill="#000000" />
    </Svg>
  );
}

export default OnRadioIcon;
