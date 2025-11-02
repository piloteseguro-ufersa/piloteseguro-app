import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function LogScoreReportIcon() {
  return (
    <Svg width={42} height={42} viewBox="0 0 42 42" fill="none">
      <Circle
        cx={21}
        cy={21}
        r={18.5}
        fill="#878787"
        stroke="#D4D4D4"
        strokeWidth={5}
      />
      <Path
        d="M26.6 15.4v11.2H15.4V15.4h11.2zm1.6-1.6H13.8v14.4h14.4V13.8zM25 25h-8v-.8h8v.8zm0-1.6h-8v-.8h8v.8zm0-2.4h-8v-4h8v4z"
        fill="#FCFCFC"
      />
    </Svg>
  );
}

export default LogScoreReportIcon;
