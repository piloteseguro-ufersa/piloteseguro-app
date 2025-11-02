import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function AnswerIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <Path
        d="M14.439 15a.5.5 0 01-.44-.25 7.595 7.595 0 00-6.5-3.75v3a.5.5 0 01-.598.49.5.5 0 01-.257-.135l-6-6a.5.5 0 010-.71l6-6a.5.5 0 01.77.078.5.5 0 01.085.277v3.055a8.595 8.595 0 017.5 8.5c0 .334-.023.668-.065 1a.5.5 0 01-.395.43l-.1.015zm-7.19-5a8.81 8.81 0 016.75 3 7.655 7.655 0 00-7.045-7 .5.5 0 01-.455-.5V3.205L1.704 8l4.795 4.795V10.5a.5.5 0 01.5-.5h.27-.02z"
        fill="#000"
      />
    </Svg>
  );
}

export default AnswerIcon;
