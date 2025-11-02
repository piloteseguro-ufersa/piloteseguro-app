/* eslint-disable react-native/no-inline-styles */
/* eslint-disable unused-imports/no-unused-vars */
import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';

import { Button } from '@/ui';
import { fetchDataUserDriverLevel, upLevel } from '@/utils/utils';

type Props = {
  videoId: string;
  finishProgress?: any;
  topicId?: string;
  setOpenLevelModal?: any;
};

export default function Video({
  videoId,
  finishProgress,
  topicId,
  setOpenLevelModal,
}: Props) {
  const [playing, setPlaying] = useState(false);

  const onStateChange = useCallback(
    async (state: any) => {
      if (state === 'ended') {
        const oldValue = await fetchDataUserDriverLevel();

        setPlaying(false);
        finishProgress(
          { topicId: topicId },
          {
            onSuccess: async (response: any) => {
              const newValue = await fetchDataUserDriverLevel();
              upLevel(
                oldValue.driverLevel.toString(),
                newValue.driverLevel.toString(),
                setOpenLevelModal
              );
            },
            onError: (error: any) => {
              console.log(error);
            },
          }
        );
      }
    },
    [finishProgress, setOpenLevelModal, topicId]
  );

  return (
    <>
      <View>
        {videoId ? (
          <View style={{ pointerEvents: 'none' }}>
            <YoutubePlayer
              height={230}
              play={playing}
              videoId={videoId.toString().split('v=')[1]}
              onChangeState={onStateChange}
              initialPlayerParams={{
                //controls: false,
                modestbranding: true,
                rel: false,
              }}
            />
          </View>
        ) : null}

        <Button
          label={playing ? 'Pausar' : 'Assistir'}
          onPress={() => setPlaying(!playing)}
        />
      </View>
    </>
  );
}
