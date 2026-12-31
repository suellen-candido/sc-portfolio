/** As divisórias da pasta, na ordem das abas. As cores ficam no tema, via data-section. */
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'certificates', label: 'Certificates' },
] as const

export type SectionId = (typeof sections)[number]['id']

export const FIRST_SECTION: SectionId = 'about'

/** Lê um id vindo de fora (um controle, um link) e cai na primeira aba se não existir. */
export function toSectionId(value: string | undefined): SectionId {
  return sections.find((section) => section.id === value)?.id ?? FIRST_SECTION
}
