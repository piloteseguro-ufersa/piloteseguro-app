export function getDate(date: string): any {
  const day = date.substring(0, 2);
  const month = date.substring(3, 5);
  const year = date.substring(6, 10);
  const newDate = `${year}-${month}-${day}`;
  return new Date(newDate);
}

export function getFormatDate(date: string): any {
  if (date) {
    const year = date.substring(0, 4);
    const month = date.substring(5, 7);
    const day = date.substring(8, 10);
    return `${day}/${month}/${year}`;
  }
  return null;
}

export function getFirstName(name: string) {
  if (name && name.length > 1) return name.split(' ')[0];

  return name;
}

export function getNameUserScoreByType(name: string) {
  switch (name) {
    case 'COMPARTILHAR':
      return 'Compartilhar';
    case 'COMPLETAR_AULA':
      return 'Completar Aula';
    case 'COMPLETAR_TESTE_100':
      return 'Completar Teste 100%';
    case 'COMPLETAR_TESTE_85':
      return 'Completar Teste 85%';
    case 'COMPLETAR_TESTE_70':
      return 'Completar Teste 70%';
    case 'RESPONDER_QUESTAO_CORRETA':
      return 'Responder Questão';
    case 'COMENTAR_AULA':
      return 'Comentar';
    case 'CURTIR':
      return 'Curtir';
    case 'COMPLETAR_FASE':
      return 'Completar Fase';
    case 'SEMANAL_ACESSO':
      return 'Acessar o aplicativo';
    case 'SEMANAL_VIDEO':
      return 'Assistir vídeo';
    default:
      return '';
  }
}

export const fetchDataUserDriverLevel = async () => {
  const response: any = await fetch(
    'https://piloteseguro.ufersa.edu.br/api/user/driverLevel'
  );
  const data = await response.json();

  return data;
};

export const upLevel = (oldValue: string, newValue: string, func?: any) => {
  if (oldValue !== newValue) {
    if (func) {
      func(true);
      return true;
    }
  } else {
    return false;
  }
};
