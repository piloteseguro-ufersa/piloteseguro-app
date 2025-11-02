import * as React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

function NewRankingRegionalIcon(props: any) {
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
        d="M19.464 13A8.08 8.08 0 1029 22.536M26.551 25.8c.298-.063.584-.17.85-.318m-4.25-.21c.477.209.935.363 1.374.465m-4.44-2.379c.33.232.684.51 1.028.75M13.8 22.46c.257-.125.536-.27.85-.394m1.91-.266c.45.05.953.178 1.525.418M25.8 17.4a1.2 1.2 0 10-2.4 0 1.2 1.2 0 002.4 0z"
        stroke="#FCFCFC"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M25.39 22.296a1.168 1.168 0 01-.79.304 1.168 1.168 0 01-.79-.304c-1.942-1.795-4.544-3.802-3.275-6.714C21.22 14.007 22.867 13 24.599 13c1.732 0 3.379 1.008 4.064 2.582 1.268 2.91-1.328 4.924-3.273 6.714z"
        stroke="#FCFCFC"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default NewRankingRegionalIcon;
