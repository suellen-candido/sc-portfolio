import foto from '../assets/suellen.jpeg'


export type Profile = {
  siteName: string
  name: string
  course: string
  institution: string
  institutionShort: string
  campus: string
  semester: string
  expectedGraduation: string
  areas: string[]
  /** Resumo mostrado no crachá. A lista completa fica em skills.ts. */
  skills: string[]
  headline: string
  /** Apresentação em primeira pessoa, um parágrafo por item. */
  about: string[]
  /**
   * Fotografia. Salve o arquivo em src/assets/, faça
   * "import foto from '../assets/suellen.jpg'" e use photo: foto.
   */
  photo: string
  photoAlt: string
  /** Endereços completos, com https://. */
  linkedinUrl: string
  githubUrl: string
  portfolioUrl: string
  lattesUrl: string
  /** E-mail profissional. */
  email: string
  academicEmail: string
}

export const profile: Profile = {
  siteName: "Suellen's Archive",
  name: 'Suellen Cândido',
  course: 'Análise e Desenvolvimento de Sistemas',
  institution: 'Universidade Federal do Ceará',
  institutionShort: 'UFC',
  campus: 'Itapajé',
  semester: '4º semestre',
  expectedGraduation: 'dezembro de 2027',
  areas: ['Desenvolvimento de software', 'Inteligência artificial', 'Pesquisa científica', 'Front-end'],
  skills: ['IA Generativa (pesquisa)', 'APIs REST', 'React e TypeScript', 'Python e Java (em desenvolvimento)'],
  headline: 'Entre uma boa pergunta de pesquisa e uma solução que funciona.',
  about: [
    'Estudo Análise e Desenvolvimento de Sistemas na UFC, campus Itapajé, e é nesse encontro entre software, inteligência artificial e pesquisa que quero construir meu caminho.',
    'Na iniciação científica, meus temas são a otimização de algoritmos de IA Generativa e a mitigação do drift de modelo.',
    'Sou representante discente do campus (2026.2 a 2027.2). No projeto de extensão Vitrine de Projetos, atuei como Product Owner e desenvolvedora front-end, o que me fez olhar para além do código: entender o que precisa ser feito e organizar requisitos.',
  ],
  photo: foto,
  photoAlt: 'Retrato de Suellen Cândido',
  linkedinUrl: 'https://www.linkedin.com/in/suellencandido/',
  githubUrl: 'https://github.com/suellen-candido',
  portfolioUrl: '',
  lattesUrl: 'https://busca-cv-lattes.cnpq.br/curriculo/3941237068238963',
  email: 'suellencandidosca@gmail.com',
  academicEmail: 'suellencandido@alu.ufc.br',
}
