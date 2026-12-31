import { profile } from '../../data/profile'
import { languages } from '../../data/skills'
import { Block, ExternalLink, Pending, SheetHeading } from '../../components/Sheet'

export function AboutSection() {
  const links = [
    { label: 'LinkedIn', href: profile.linkedinUrl, text: 'linkedin.com/in/suellencandido' },
    { label: 'GitHub', href: profile.githubUrl, text: profile.githubUrl.replace(/^https?:\/\//, '') },
    { label: 'Lattes', href: profile.lattesUrl, text: 'Currículo Lattes' },
    { label: 'Profissional', href: `mailto:${profile.email}`, text: profile.email },
    { label: 'Acadêmico', href: `mailto:${profile.academicEmail}`, text: profile.academicEmail },
  ]
  const facts = [
    ['Nome', profile.name],
    ['Curso', profile.course],
    ['Instituição', `${profile.institution} (${profile.institutionShort}), campus ${profile.campus}`],
    ['Momento', `${profile.semester}, conclusão prevista para ${profile.expectedGraduation}`],
    ['Representação', 'Representante discente do campus (2026.2 a 2027.2)'],
    ['Interesses', profile.areas.join(', ')],
  ]

  return (
    <>
      <SheetHeading section="about" title="About" subtitle="Quem assina este arquivo" />
      <p className="mt-8 max-w-2xl font-serif text-2xl leading-snug text-balance italic md:text-3xl">
        {profile.headline}
      </p>
      <div className="mt-5 max-w-2xl space-y-4 leading-relaxed">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <Block title="Ficha pessoal">
        <dl className="divide-y divide-rule">
          {facts.map(([term, value]) => (
            <div key={term} className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr]">
              <dt className="text-sm text-section-ink">{term}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="Idiomas">
        <ul className="grid gap-3 sm:grid-cols-2">
          {languages.map((language) => (
            <li key={language.name} className="depth rounded-paper border border-rule px-4 py-3">
              <p className="font-serif text-xl">{language.name}</p>
              <p className="text-sm">{language.status}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Links profissionais">
        <dl>
          {links.map((link) => (
            <div key={link.label} className="flex min-h-11 flex-wrap items-center gap-x-4">
              <dt className="w-24 text-sm text-section-ink">{link.label}</dt>
              <dd>
                {link.href ? <ExternalLink href={link.href}>{link.text}</ExternalLink> : <Pending>A adicionar</Pending>}
              </dd>
            </div>
          ))}
        </dl>
      </Block>
    </>
  )
}
