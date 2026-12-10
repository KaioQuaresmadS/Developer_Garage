export type ProjectStatus = 'Concluído' | 'Em produção';

export interface Project {
  slug: string;
  index: number;
  status: ProjectStatus;
  name: string;
  category: string;
  eyebrow: string;
  summary: string;
  challenge: string;
  solution: string;
  scope?: string[];
  delivered: string[];
  stack: string[];
  figCaption: string;
  image: string;
  links: { demo?: string; repo?: string };
}
export const PROJECTS: Project[] = [
  {
    slug: 'Aliança',
    index: 1,
    name: 'Aliança',
    status: 'Concluído',
    category: 'SISTEMA WEB',
    eyebrow: '/ BAIA 01 · SISTEMA WEB',
    summary:
      'Um sistema fullstack para gerenciar um casamento, com lista de presentes e pagamento online integrado.',
    challenge:
      'Os noivos precisavam de um jeito simples de receber presentes online, de saber quantos convidados iriam à cerimônia para organizar a igreja, e de passar a todos o endereço e as informações do dia.',
    solution:
      'API em ASP.NET Core (.NET 10) com PostgreSQL, front-end em Angular e checkout com Mercado Pago. Back-end em Docker no Render e front-end no Netlify.',
    delivered: [
      'Lista de presentes com pagamento online via Mercado Pago',
      'Lista de confirmação de presença, usada pelos noivos no planejamento da cerimônia',
      'Página com endereço e informações da cerimônia para os convidados',
      'Painel administrativo com exportação para Excel, criação e modificação de presentes',
    ],
    stack: [
      'ASP.NET Core',
      '.NET 10',
      'Angular',
      'PostgreSQL',
      'Docker',
      'Render',
      'Netlify',
      'Mercado Pago',
    ],
    figCaption: 'FIG. 01 · CUPÊ LARANJA',
    image: '/assets/garage/car-vows.png',
    links: { demo: '' },
  },
  {
    slug: 'bloom',
    index: 2,
    name: 'BLOOM',
    status: 'Em produção',
    category: 'IDENTIDADE VISUAL',
    eyebrow: '/ BAIA 02 · IDENTIDADE VISUAL',
    summary:
      'Identidade visual para o salão B.Beauty e o planejamento de um sistema de agendamento, com vitrine do salão e área para gerenciar a agenda.',
    challenge:
      'A marca tinha um monograma "BB" visualmente redundante, e o salão precisava de uma forma simples de mostrar seu trabalho e organizar os horários.',
    solution:
      'Um selo botânico refinado que resolve a redundância do monograma. Para o próximo passo, um site com vitrine pública do salão e área administrativa de agenda.',
    scope: [
      'Redesign da identidade visual do salão B.Beauty',
      'Criação do selo botânico para substituir o monograma BB',
      'Planejamento do sistema de agendamento com vitrine pública e área administrativa',
    ],
    delivered: ['Redesign da marca com selo botânico'],
    stack: [
      'Branding',
      'Design de logo',
      'Direção visual',
      '[CONFIRMAR ferramentas]',
    ],
    figCaption: 'FIG. 02 · SEDÃ MARFIM',
    image: '/assets/garage/car-bloom.-producao.png',
    links: {},
  },
  {
    slug: 'Automação',
    index: 3,
    name: 'Automação',
    status: 'Concluído',
    category: 'AUTOMAÇÃO',
    eyebrow: '/ BAIA 03 · AUTOMAÇÃO',
    summary:
      'Automação em Python e Playwright que executa tarefas repetitivas em um sistema web de gestão de processos administrativos, com validação, log e relatório em planilha.',
    challenge:
      'A equipe tinha um alto volume de demandas repetitivas, que se acumulavam e atrasavam as entregas. O objetivo era um robô capaz de analisar os casos, preencher planilhas e documentos e guardar tudo organizado para revisão da equipe.',
    solution:
      'O usuário faz o login manualmente e o robô assume: fecha pop-ups, localiza o documento de consulta, confere se o conteúdo segue o modelo esperado antes de criar um novo e inclui o documento. O processamento pode ser feito em lote, por uma interface web. Quando encontra dados incorretos ou inconsistentes, o serviço é interrompido e mostra ao usuário exatamente o que precisa ser corrigido. Todas as execuções ficam registradas em log.',
    delivered: [
      'Automação rodando 24h em servidor próprio, com backup e monitoramento',
      'Processamento em lote por interface web, com acompanhamento do andamento',
      'Resultados salvos em planilha, com opção de exportação',
      'Log simples e detalhado de cada execução',
      'Validações que interrompem o fluxo e apontam o erro quando os dados estão incorretos',
      'Senhas protegidas com hash, seguindo boas práticas alinhadas à LGPD',
      // [CONFIRMAR] Resultado: tempo economizado ou volume processado, ex.: "Redução de X horas por semana"
    ],
    stack: [
      'Python',
      'Playwright',
      'Docker',
      'Linux',
      'HTML · CSS · JavaScript',
      'openpyxl',
      'pdfplumber',
    ],
    figCaption: 'FIG. 03 · UTILITÁRIO VERDE-OLIVA',
    image: '/assets/garage/car-radar.png',
    links: {},
  },
];
