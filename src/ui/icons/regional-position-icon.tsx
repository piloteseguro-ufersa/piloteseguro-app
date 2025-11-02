import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function RegionalPositionIcon(props: any) {
  return (
    <Svg width={16} height={15} viewBox="0 0 16 15" fill="none" {...props}>
      <Path
        d="M6.719.533a6.734 6.734 0 107.947 7.947M12.625 11.2a2.53 2.53 0 00.708-.265m-3.541-.175c.398.174.78.303 1.145.387m-3.7-1.982c.275.193.57.425.856.625M2 8.417c.215-.105.447-.225.709-.329M4.3 7.866c.375.042.795.149 1.27.349M12 4.2a1 1 0 10-2 0 1 1 0 002 0z"
        stroke="#3B88C3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M11.658 8.28a.973.973 0 01-.66.253.973.973 0 01-.658-.253C8.722 6.784 6.554 5.112 7.612 2.685 8.184 1.373 9.556.533 10.999.533s2.815.84 3.387 2.152c1.056 2.424-1.107 4.104-2.728 5.595z"
        stroke="#3B88C3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default RegionalPositionIcon;
