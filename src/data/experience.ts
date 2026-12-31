/** TRAJETÓRIA. Nenhum item aqui é emprego ou estágio. period vazio = "Período a informar". */
export type Experience = {
  title: string
  category: 'Iniciação científica' | 'Projeto de extensão' | 'Projeto acadêmico' | 'Representação estudantil' | 'Projeto de pesquisa' | 'Evento' | 'Experiência acadêmica'
  place: string
  period: string
  description: string
  url?: string
  images?: string[]
}

export const experiences: Experience[] = [
  {
    category: 'Projeto de extensão',
    title: 'PELICAN: Programa de Extensão em Infraestrutura para Computação Avançada (voluntária)',
    place: 'UFC',
    period: '2025 a 2026',
    description: 'Time de pesquisa científica. Como voluntária, participei de atividades sobre Digital Twins e UAVs no monitoramento de incêndios na Caatinga (FOGO).',
  },
  {
    category: 'Iniciação científica',
    title: 'PIBIC: Otimização de Algoritmos de IA Generativa (bolsista)',
    place: 'UFC',
    period: '2025 a 2026',
    description: 'Pesquisa em IA Generativa.',
  },
  {
    category: 'Evento',
    title: 'Feira das Profissões',
    place: 'UFC Campus do Pici - Fortaleza',
    period: '2025',
    description: 'Participação na feira.',
    images: ['events/feira-profissoes-2025-1.jpg', 'events/feira-profissoes-2025-2.jpg'],
  },
  {
    category: 'Experiência acadêmica',
    title: 'Laboratório de Programação',
    place: 'Graduação, UFC',
    period: '2025',
    description: 'Laboratório de disciplina da grade curricular.',
  },
  {
    category: 'Evento',
    title: 'Apresentação nos Encontros Universitários',
    place: 'UFC',
    period: '2025',
    description: 'Apresentação do trabalho sobre Otimização de Algoritmos de IA Generativa.',
    images: ['events/encontros-2025-1.jpg', 'events/encontros-2025-2.jpg'],
  },
  {
    category: 'Projeto acadêmico',
    title: 'Vitrine de Projetos: Product Owner e desenvolvedora front-end',
    place: 'UFC Campus Itapajé',
    period: '2026',
    description: 'Gestão do produto e desenvolvimento front-end.',
  },
  {
    category: 'Experiência acadêmica',
    title: 'Laboratório de Design de Interfaces',
    place: 'Graduação, UFC',
    period: '2026',
    description: 'Laboratório de disciplina da grade curricular.',
  },
  {
    category: 'Experiência acadêmica',
    title: 'Laboratório de Desenvolvimento Web',
    place: 'Graduação, UFC',
    period: '2026',
    description: 'Laboratório de disciplina da grade curricular.',
  },
  {
    category: 'Experiência acadêmica',
    title: 'Laboratório de Teste de Software',
    place: 'Graduação, UFC',
    period: '2026',
    description: 'Laboratório de disciplina da grade curricular.',
  },
  {
    category: 'Experiência acadêmica',
    title: 'Laboratório de Sistemas Embarcados',
    place: 'Graduação, UFC',
    period: '2026',
    description: 'Laboratório de disciplina da grade curricular.',
  },
  {
    category: 'Experiência acadêmica',
    title: 'Laboratório de Sistemas Distribuídos',
    place: 'Graduação, UFC',
    period: '2026',
    description: 'Ambiente distribuído com Hadoop 2.9.2, Debian e Java 8: nós master e workers, HDFS e YARN.',
  },
  {
    category: 'Evento',
    title: 'I Workshop de Iniciação Científica LASP/INCT Signals',
    place: 'Campus do Pici, UFC, Fortaleza',
    period: '17 de agosto de 2026',
    description: 'Apresentei o trabalho "Desafios no Desenvolvimento de Soluções com UAV e Digital Twins". A participação foi noticiada na página do campus.',
    url: 'https://itapaje.ufc.br/pt/noticias/alunas-do-campus-de-itapaje-apresentam-trabalhos-no-i-workshop-de-iniciacao-cientifica-laspinct-signals',
    images: ['research/workshop-programacao.png', 'research/workshop-apresentacao.jpg'],
  },
  {
    category: 'Iniciação científica',
    title: 'PIBIC: Mitigação do drift de modelo (bolsista)',
    place: 'UFC',
    period: '2026 a 2027',
    description: 'Pesquisa sobre drift em modelos.',
  },
  {
    category: 'Representação estudantil',
    title: 'Representante discente do campus',
    place: 'UFC Campus Itapajé',
    period: '2026.2 a 2027.2',
    description: 'Representação dos estudantes do campus.',
  },
  {
    category: 'Evento',
    title: 'Apresentação nos Encontros Universitários',
    place: 'UFC Campus Itapajé',
    period: '4 de novembro de 2026',
    description: 'Apresentação do trabalho sobre Otimização de Algoritmos de IA Generativa.',
    images: ['events/encontros-2026-1.jpg', 'events/encontros-2026-2.jpg'],
  },
]

/** Disciplinas relevantes: acrescente os nomes aqui. */
export const courses: string[] = [
  'Design de Interfaces',
  'Desenvolvimento Web',
  'Teste de Software',
  'Sistemas Distribuídos',
  'Sistemas Embarcados',
]
