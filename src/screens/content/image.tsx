/* eslint-disable react-native/no-inline-styles */
import React, { useEffect } from 'react';
import { Image as RNImage } from 'react-native';

import { Image } from '@/ui';

export default function ImageRisizeble({ url }: any) {
  const [desiredHeight, setDesiredHeight] = React.useState(1.5);

  useEffect(() => {
    RNImage.getSize(url, (width, height) => {
      let area = height * width;
      if (area > 50000) setDesiredHeight(1.5);
      else setDesiredHeight(6);
    });
  }, [url]);

  return (
    <Image
      className="w-full"
      source={{
        uri: url,
      }}
      style={{
        resizeMode: 'contain',
        aspectRatio: desiredHeight,
      }}
    />
  );
}
