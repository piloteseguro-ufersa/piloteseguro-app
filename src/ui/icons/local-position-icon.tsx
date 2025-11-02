import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function LocalPositionIcon(props: any) {
  return (
    <Svg width={16} height={17} viewBox="0 0 16 17" fill="none" {...props}>
      <Path
        d="M3.285 11.119c-1.207.362-1.953.862-1.953 1.414 0 1.105 2.985 2 6.667 2s6.666-.895 6.666-2c0-.552-.746-1.052-1.952-1.414"
        stroke="#3B88C3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7.997 11.867s4.334-2.832 4.334-6.106c0-2.335-1.94-4.228-4.334-4.228-2.393 0-4.333 1.893-4.333 4.228 0 3.274 4.333 6.106 4.333 6.106z"
        stroke="#3B88C3"
        strokeLinejoin="round"
      />
      <Path
        d="M7.999 7.533a1.667 1.667 0 100-3.333 1.667 1.667 0 000 3.333z"
        stroke="#3B88C3"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default LocalPositionIcon;
