import * as React from 'react';
import Svg, { Circle, Defs, G, Path } from 'react-native-svg';
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function LogScoreLikeIcon() {
  return (
    <Svg width={42} height={42} viewBox="0 0 42 42" fill="none">
      <G filter="url(#filter0_d_1684_704)">
        <Circle
          cx={21}
          cy={21}
          r={18.5}
          fill="#EB5757"
          stroke="#EBEBEB"
          strokeWidth={5}
        />
        <Path
          d="M16.91 18.818v8.727H14v-8.727h2.91zm2.908 8.727a1.454 1.454 0 01-1.454-1.454v-7.273c0-.4.16-.764.429-1.025L23.578 13l.771.77c.197.197.32.466.32.764l-.022.233-.69 3.324h4.588A1.455 1.455 0 0129 19.545V21c0 .19-.036.364-.102.53l-2.196 5.128a1.445 1.445 0 01-1.338.887h-6.546zm0-1.454h6.567L27.546 21v-1.454h-6.392l.822-3.87-3.157 3.164v7.25z"
          fill="#FCFCFC"
        />
      </G>
      <Defs />
    </Svg>
  );
}

export default LogScoreLikeIcon;
