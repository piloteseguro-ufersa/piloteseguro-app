import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function NewProgressIcon(props: any) {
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
        d="M16 23v-9.5c0-.236 0-.354.073-.427.073-.073.191-.073.427-.073h4.096c.2 0 .3 0 .39.036.09.037.161.106.305.245l1.488 1.438c.144.139.216.208.306.245.09.036.19.036.39.036h6.195c.243 0 .364 0 .407.078.043.078-.023.18-.155.384l-2.748 4.268c-.084.132-.127.197-.127.271 0 .073.043.14.127.27l2.748 4.268c.132.204.197.306.155.384-.042.078-.164.078-.407.078h-6.196c-.2 0-.3 0-.39-.036-.09-.037-.161-.106-.305-.245l-1.488-1.438c-.144-.139-.216-.208-.306-.245-.09-.036-.19-.036-.39-.036L16 23zm0 0v6"
        stroke="#FCFCFC"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export default NewProgressIcon;
