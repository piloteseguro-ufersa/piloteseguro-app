import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function NewRankingLocalIcon(props: any) {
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
        d="M14.735 24.33c-1.485.446-2.403 1.062-2.403 1.741 0 1.36 3.674 2.462 8.205 2.462 4.532 0 8.205-1.102 8.205-2.462 0-.68-.918-1.295-2.403-1.74"
        stroke="#FCFCFC"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M20.537 25.251s5.333-3.485 5.333-7.515c0-2.873-2.388-5.203-5.334-5.203-2.945 0-5.333 2.33-5.333 5.203 0 4.03 5.334 7.515 5.334 7.515z"
        stroke="#FCFCFC"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <Path
        d="M20.536 19.918a2.051 2.051 0 100-4.103 2.051 2.051 0 000 4.103z"
        stroke="#FCFCFC"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default NewRankingLocalIcon;
