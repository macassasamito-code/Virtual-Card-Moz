export interface ModuleTopic {
  id: string;
  number: string;
  title: string;
  detail: string;
  platforms: Array<'RedotPay' | 'Binance' | 'M-Pesa' | 'e-Mola'>;
}

export interface CourseModule {
  id: 'modulo-1' | 'modulo-2';
  code: string;
  shortTitle: string;
  fullTitle: string;
  intro: string;
  topics: ModuleTopic[];
}

export const COURSE_IMAGE_URL = '/assets/aistudio/Screenshot_20261203_105419_Gallery_6657ef48.jpg';

export const COURSE_INFO = {
  brand: 'VIRTUAL CARD MOZ',
  title: 'Curso Prático de Criação, Recargas e Transferências',
  slogan: 'Conectando Moçambique com o Mundo!',
  platform: 'Tutora Moçambique',
  priceAmount: '290',
  priceCurrency: 'METICAIS',
  priceShort: '290 MT',
  priceNote: 'Um investimento acessível para aprender a criar, recarregar e utilizar o seu cartão virtual.',
  presentation: [
    'O Virtual Card Moz é uma formação prática criada para ensinar pessoas em Moçambique a criar e utilizar um cartão virtual através da plataforma RedotPay.',
    'A formação foi organizada para orientar o aluno desde o registo e criação do cartão até aos procedimentos de aquisição de USDT através da Binance e transferência de fundos para a RedotPay.',
    'O objetivo é ajudar os participantes a compreenderem o funcionamento destas ferramentas e a realizarem operações digitais de forma orientada e consciente.',
  ],
  finalHeadline: 'O MUNDO DIGITAL ESTÁ AO TEU ALCANCE!',
  finalMessage:
    'Aprende a criar o teu cartão virtual, conhece os procedimentos de recarga e descobre novas possibilidades de pagamentos internacionais.',
  disclaimer:
    'Esta formação tem finalidade educativa. A disponibilidade dos serviços, as taxas, os limites, os requisitos de identificação e as condições de utilização dependem das plataformas envolvidas. As operações com criptomoedas apresentam riscos. O aluno deve verificar sempre os dados, as redes e os destinatários antes de confirmar qualquer transferência.',
};

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'modulo-1',
    code: 'Módulo 01',
    shortTitle: 'Criação e Cadastro do Cartão Virtual',
    fullTitle: 'MÓDULO 1 — CRIAÇÃO E CADASTRO DO CARTÃO VIRTUAL',
    intro: 'Nesta aula, vais aprender passo a passo como configurar a tua conta e emitir o cartão virtual na RedotPay:',
    topics: [
      {
        id: 'm1-1',
        number: '01',
        title: 'Como aceder à plataforma RedotPay.',
        detail: 'Acesso oficial à aplicação e preparação inicial para o registo seguro a partir do smartphone.',
        platforms: ['RedotPay'],
      },
      {
        id: 'm1-2',
        number: '02',
        title: 'Como criar e registar uma conta.',
        detail: 'Preenchimento dos dados de criação de conta e configuração básica de acesso na plataforma.',
        platforms: ['RedotPay'],
      },
      {
        id: 'm1-3',
        number: '03',
        title: 'Como realizar o cadastro.',
        detail: 'Etapas orientadas de cadastro e verificação exigidas pela plataforma para ativação do perfil.',
        platforms: ['RedotPay'],
      },
      {
        id: 'm1-4',
        number: '04',
        title: 'Como criar o cartão virtual.',
        detail: 'Procedimento completo de emissão do cartão virtual diretamente na interface da RedotPay.',
        platforms: ['RedotPay'],
      },
      {
        id: 'm1-5',
        number: '05',
        title: 'Como conhecer as funcionalidades principais do cartão.',
        detail: 'Consulta de dados do cartão, gestão na aplicação e compreensão das funções essenciais de utilização.',
        platforms: ['RedotPay'],
      },
    ],
  },
  {
    id: 'modulo-2',
    code: 'Módulo 02',
    shortTitle: 'Recargas e Transferências',
    fullTitle: 'MÓDULO 2 — RECARGAS E TRANSFERÊNCIAS',
    intro: 'Nesta aula prática, vais aprender todo o percurso desde a carteira móvel em Moçambique até aos fundos no teu cartão:',
    topics: [
      {
        id: 'm2-1',
        number: '01',
        title: 'Como utilizar M-Pesa e e-Mola no processo de aquisição de fundos.',
        detail: 'Utilização das carteiras móveis moçambicanas como ponto de partida para o processo demonstrado.',
        platforms: ['M-Pesa', 'e-Mola'],
      },
      {
        id: 'm2-2',
        number: '02',
        title: 'Como adquirir USDT através da Binance.',
        detail: 'Procedimento orientado passo a passo para adquirir USDT dentro da plataforma Binance.',
        platforms: ['Binance', 'M-Pesa', 'e-Mola'],
      },
      {
        id: 'm2-3',
        number: '03',
        title: 'Como identificar o valor de USDT adquirido.',
        detail: 'Leitura e confirmação do saldo de USDT disponível na conta antes de iniciar a transferência.',
        platforms: ['Binance'],
      },
      {
        id: 'm2-4',
        number: '04',
        title: 'Como transferir USDT da Binance para a RedotPay.',
        detail: 'Preenchimento do endereço de destino e execução orientada da transferência entre plataformas.',
        platforms: ['Binance', 'RedotPay'],
      },
      {
        id: 'm2-5',
        number: '05',
        title: 'Como verificar a rede de transferência correta.',
        detail: 'Conferência cuidadosa da rede compatível entre envio e receção para evitar erros na operação.',
        platforms: ['Binance', 'RedotPay'],
      },
      {
        id: 'm2-6',
        number: '06',
        title: 'Como confirmar a chegada dos fundos à RedotPay.',
        detail: 'Acompanhamento do estado da transação e verificação final do saldo creditado na RedotPay.',
        platforms: ['RedotPay'],
      },
    ],
  },
];

export const TARGET_AUDIENCE = [
  'Pessoas que desejam aprender a criar um cartão virtual.',
  'Estudantes e jovens interessados em pagamentos digitais.',
  'Empreendedores e profissionais que utilizam serviços internacionais.',
  'Pessoas que pretendem compreender o funcionamento de USDT, Binance e RedotPay.',
  'Utilizadores de M-Pesa e e-Mola interessados em aprender novos procedimentos de pagamento digital.',
];

export const REQUIREMENTS = [
  {
    id: 'req-phone',
    label: 'Um smartphone com acesso à internet.',
    hint: 'Para instalar e acompanhar os procedimentos nas aplicações.',
  },
  {
    id: 'req-number',
    label: 'Um número de telefone funcional.',
    hint: 'Necessário para registo e confirmação de segurança.',
  },
  {
    id: 'req-apps',
    label: 'Acesso às plataformas e aplicações necessárias.',
    hint: 'RedotPay, Binance e o acesso às aulas na Tutora Moçambique.',
  },
  {
    id: 'req-wallet',
    label: 'Uma carteira móvel M-Pesa ou e-Mola para acompanhar os procedimentos demonstrados.',
    hint: 'Utilizada no processo de aquisição de fundos apresentado no Módulo 2.',
  },
  {
    id: 'req-time',
    label: 'Disponibilidade para acompanhar as duas aulas práticas.',
    hint: 'Dois módulos objetivos em vídeo para ver ao teu ritmo.',
  },
];

export const BENEFITS = [
  {
    number: '01',
    title: 'Aprendizagem prática e orientada',
    description: 'Conteúdo estruturado do início ao fim para realizares operações digitais de forma consciente.',
  },
  {
    number: '02',
    title: 'Dois módulos em vídeo',
    description: 'Aulas objetivas cobrindo primeiro o registo e criação do cartão e depois as recargas e transferências.',
  },
  {
    number: '03',
    title: 'Explicações passo a passo',
    description: 'Demonstração direta de cada etapa no smartphone sem linguagem desnecessariamente complexa.',
  },
  {
    number: '04',
    title: 'Conhecimento sobre criação e utilização do cartão virtual',
    description: 'Domina o registo, o cadastro e as funcionalidades principais do teu cartão na RedotPay.',
  },
  {
    number: '05',
    title: 'Aprendizagem dos procedimentos de aquisição e transferência de USDT',
    description: 'Compreende como ligar M-Pesa ou e-Mola à Binance, confirmar a rede correta e validar a chegada à RedotPay.',
  },
];

export interface FlowStep {
  step: string;
  title: string;
  platform: string;
  summary: string;
  moduleRef: string;
}

export const PAYMENT_FLOW_STEPS: FlowStep[] = [
  {
    step: '01',
    title: 'Carteira Móvel Local',
    platform: 'M-Pesa / e-Mola',
    summary: 'Inicias o processo a partir da tua carteira móvel M-Pesa ou e-Mola em Moçambique.',
    moduleRef: 'Módulo 2',
  },
  {
    step: '02',
    title: 'Aquisição de USDT',
    platform: 'Binance',
    summary: 'Adquires USDT através da Binance e identificas o valor exato disponível na conta.',
    moduleRef: 'Módulo 2',
  },
  {
    step: '03',
    title: 'Transferência & Rede Correta',
    platform: 'Binance → RedotPay',
    summary: 'Verificas os dados, o destinatário e a rede de transferência compatível antes de confirmar.',
    moduleRef: 'Módulo 2',
  },
  {
    step: '04',
    title: 'Cartão Virtual Pronto',
    platform: 'RedotPay',
    summary: 'Confirmas a chegada dos fundos à RedotPay para utilização no teu cartão virtual.',
    moduleRef: 'Módulos 1 e 2',
  },
];
