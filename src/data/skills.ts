/**
 * COMPETÊNCIAS. Para adicionar uma, acrescente um item no grupo certo.
 * Só declare "level" quando houver evidência; sem ele, o item aparece sem nível.
 */
export const levels = {
  pratica: { label: 'Uso prático', hint: 'Já usei para construir algo' },
  pesquisa: { label: 'Em pesquisa', hint: 'Faz parte da investigação científica' },
  academico: { label: 'Laboratório acadêmico', hint: 'Usado em atividade da graduação' },
  desenvolvimento: { label: 'Em desenvolvimento', hint: 'Aprendendo ou com base inicial' },
  estudo: { label: 'Estudado', hint: 'Visto em cursos e estudos' },
} as const

export type Level = keyof typeof levels
export type Skill = { name: string; level?: Level; context?: string }
export type SkillGroup = { title: string; note?: string; skills: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programação e desenvolvimento',
    skills: [
      { name: 'Desenvolvimento de software', level: 'pratica', context: 'Projetos acadêmicos e práticos' },
      { name: 'APIs REST', level: 'pratica', context: 'Contato prático' },
      { name: 'React', level: 'pratica', context: "Interface do SC Portfólio" },
      { name: 'TypeScript', level: 'pratica', context: "Interface do SC Portfólio" },
      { name: 'HTML e CSS', level: 'pratica', context: 'Construção de interfaces; front-end na Vitrine de Projetos' },
      { name: 'JavaScript', level: 'estudo', context: 'Desenvolvimento web; curso da Rocketseat' },
      { name: 'Python', level: 'desenvolvimento', context: 'Conhecimento básico' },
      {
        name: 'Java',
        level: 'desenvolvimento',
        context: 'Em aprendizado; Java 8 no laboratório de Sistemas Distribuídos',
      },
      { name: 'C', level: 'academico', context: 'Calculadora com RPC e threads' },
      { name: 'Programação Orientada a Objetos', level: 'desenvolvimento' },
    ],
  },
  {
    title: 'Inteligência artificial e Machine Learning',
    skills: [
      { name: 'Inteligência Artificial', level: 'estudo' },
      { name: 'Machine Learning', level: 'estudo' },
      { name: 'Deep Learning', level: 'estudo' },
      { name: 'IA Generativa', level: 'pesquisa' },
      { name: 'Otimização de algoritmos de IA Generativa', level: 'pesquisa' },
      { name: 'Avaliação de desempenho de algoritmos', level: 'pesquisa' },
      { name: 'Experimentação em IA', level: 'pesquisa' },
    ],
  },
  {
    title: 'Ferramentas e tecnologias',
    skills: [
      { name: 'Git', level: 'estudo', context: 'Curso da Rocketseat' },
      { name: 'GitHub', level: 'estudo', context: 'Curso da Rocketseat' },
      { name: 'Docker', level: 'pratica', context: 'PokeDex CODE' },
      { name: 'Figma' },
      { name: 'Visual Studio Code' },
      { name: 'Vite', level: 'pratica', context: "Build do SC Portfólio" },
    ],
  },
  {
    title: 'Sistemas distribuídos',
    note: 'Experiência acadêmica: configuração de um ambiente distribuído com nós master e workers em um laboratório da graduação.',
    skills: [
      { name: 'Hadoop 2.9.2', level: 'academico' },
      { name: 'HDFS', level: 'academico' },
      { name: 'YARN', level: 'academico' },
      { name: 'Linux (Debian)', level: 'academico' },
      { name: 'VirtualBox' },
      { name: 'SSH' },
    ],
  },
  {
    title: 'Pesquisa científica',
    skills: [
      { name: 'Pesquisa bibliográfica', level: 'pesquisa' },
      { name: 'Revisão sistemática da literatura', level: 'pesquisa' },
      { name: 'Formulação de questões de pesquisa', level: 'pesquisa' },
      { name: 'PICOC', level: 'pesquisa' },
      { name: 'Parsifal', level: 'pesquisa' },
      { name: 'Análise de algoritmos', level: 'pesquisa' },
      { name: 'Análise de resultados', level: 'pesquisa' },
      { name: 'Investigação de problemas em IA Generativa', level: 'pesquisa' },
    ],
  },
  {
    title: 'Produto e organização',
    skills: [
      { name: 'Product Ownership', level: 'pratica', context: 'Vitrine de Projetos, UFC Itapajé' },
      { name: 'Organização de requisitos' },
      { name: 'Organização de projetos' },
    ],
  },
  {
    title: 'Habilidades interpessoais',
    skills: [
      'Pensamento analítico',
      'Resolução de problemas',
      'Iniciativa',
      'Colaboração',
      'Comunicação',
      'Pesquisa e aprendizado contínuo',
    ].map((name) => ({ name })),
  },
]

export const languages = [
  { name: 'Português', status: 'Língua materna' },
  { name: 'Inglês', status: 'Compreendo bem, leio bem e falo pouco' },
  { name: 'Japonês', status: 'Falo e compreendo bem, leio pouco' },
  { name: 'Francês', status: 'Falo e compreendo bem, leio pouco' },
  { name: 'Mandarim', status: 'Falo, leio e compreendo pouco' },
]
