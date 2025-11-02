/* eslint-disable unused-imports/no-unused-vars */
import React from 'react';

import { Text, View } from '@/ui';
import LogScoreClassIcon from '@/ui/icons/log-score-class-icon';
import LogScoreCommentIcon from '@/ui/icons/log-score-comment-icon';
import LogScoreLikeIcon from '@/ui/icons/log-score-like-icon';
import LogScoreReportIcon from '@/ui/icons/log-score-report-icon';
import LogScoreShareIcon from '@/ui/icons/log-score-share-icon';
import { getFormatDate, getNameUserScoreByType } from '@/utils/utils';

interface ItemScoreProps {
  score: number;
  title: string;
  date: string;
  type: string;
}

const ItemScore: React.FC<ItemScoreProps> = ({ score, title, date, type }) => {
  return (
    <View className="itens-center mb-4 flex w-full flex-row justify-between">
      <View className="flex flex-row gap-2">
        <View>
          {title === 'COMPARTILHAR' && <LogScoreShareIcon />}
          {title === 'COMPLETAR_AULA' && <LogScoreClassIcon />}
          {title === 'COMENTAR_AULA' && <LogScoreCommentIcon />}
          {title === 'CURTIR' && <LogScoreLikeIcon />}
          {title === 'COMPLETAR_FASE' && <LogScoreReportIcon />}
          {title === 'RESPONDER_QUESTAO_CORRETA' && <LogScoreReportIcon />}
          {title === 'COMPLETAR_TESTE_70' && <LogScoreReportIcon />}
          {title === 'COMPLETAR_TESTE_85' && <LogScoreReportIcon />}
          {title === 'COMPLETAR_TESTE_100' && <LogScoreReportIcon />}
          {title === 'SEMANAL_ACESSO' && <LogScoreReportIcon />}
          {title === 'SEMANAL_VIDEO' && <LogScoreReportIcon />}
        </View>
        <View>
          <Text variant="sm" className="text-gray-600">
            {getNameUserScoreByType(title)}
          </Text>
          <Text variant="sm" className="text-gray-400">
            {getFormatDate(date)}
          </Text>
        </View>
      </View>
      <View className="pt-2">
        <Text>{score} pontos</Text>
      </View>
    </View>
  );
};

export default ItemScore;
