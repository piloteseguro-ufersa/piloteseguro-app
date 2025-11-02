import * as React from 'react';
import Svg, { ClipPath, Defs, G, Path } from 'react-native-svg';

function NotCheck() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <G clipPath="url(#clip0_260_470)">
        <Path
          d="M3.516 20.484A12 12 0 1120.19 3.22 12 12 0 013.516 20.484zM13.68 12l3.396-3.396-1.692-1.692L12 10.308 8.604 6.912 6.912 8.604 10.308 12l-3.396 3.396 1.692 1.692L12 13.692l3.396 3.396 1.692-1.692L13.692 12h-.012z"
          fill="#C35C5C"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_260_470">
          <Path fill="#fff" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default NotCheck;
