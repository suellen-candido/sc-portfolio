import { useState } from 'react'

import { formatDate, publishedCertificates, type Certificate } from '../../data/certificates'
import { isEditing } from '../../lib/editing'
import { safeImage } from '../../lib/url'
import { Chips, ExternalLink, Pending, SheetHeading } from '../../components/Sheet'
import { CertificateEditor, useCertificateDraft } from './CertificateEditor'

export function CertificatesSection() {
  const draft = useCertificateDraft()
  const list = isEditing ? draft.list : publishedCertificates
  const [category, setCategory] = useState('')
  const [issuer, setIssuer] = useState('')
  const [selected, setSelected] = useState<Certificate | null>(null)

  const unique = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
  const categories = unique(list.map((c) => c.category))
  const issuers = unique(list.map((c) => c.issuer))
  const activeCategory = categories.includes(category) ? category : ''
  const activeIssuer = issuers.includes(issuer) ? issuer : ''
  const shown = list
    .filter((c) => (!activeCategory || c.category === activeCategory) && (!activeIssuer || c.issuer === activeIssuer))
    .sort((a, b) => b.issued.localeCompare(a.issued))

  return (
    <>
      <SheetHeading section="certificates" title="Certificates" subtitle="Certificações, cursos e trilhas de estudo" />
      {isEditing && <CertificateEditor draft={draft} selected={selected} onSelect={setSelected} />}

      <div className="mt-7 flex flex-wrap gap-3">
        <Filter label="Categoria" value={activeCategory} options={categories} onChange={setCategory} />
        <Filter label="Instituição" value={activeIssuer} options={issuers} onChange={setIssuer} />
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-ink-soft">
        {shown.length} {shown.length === 1 ? 'registro' : 'registros'}
      </p>

      <ul className="certificates mt-4 grid gap-4 lg:grid-cols-2">
        {shown.map((item) => (
          <li
            key={item.id}
            className="depth flex flex-col rounded-paper border border-rule border-t-4 border-t-section p-4 shadow-scrap"
          >
            {safeImage(item.image) && (
              <img
                src={safeImage(item.image)}
                alt={`Certificado: ${item.name}`}
                loading="lazy"
                className="mb-3 max-h-40 w-full object-contain"
              />
            )}
            {(item.kind || item.category) && (
              <p className="text-sm text-section-ink">{[item.kind, item.category].filter(Boolean).join(' · ')}</p>
            )}
            <h2 className="mt-1 text-xl leading-snug">{item.name}</h2>
            <p className="font-medium">{item.issuer || <Pending>Instituição a confirmar</Pending>}</p>
            <p className="mt-1 text-sm">
              {item.issued ? `Emitido em ${formatDate(item.issued)}` : <Pending>Data de emissão a informar</Pending>}
              {item.expires && ` · válido até ${formatDate(item.expires)}`}
            </p>
            {item.credentialId && <p className="text-sm wrap-anywhere">Identificador: {item.credentialId}</p>}
            <div className="mt-3">
              <Chips items={item.skills} label="Competências relacionadas" />
            </div>
            <div className="mt-auto pt-2">
              {item.url ? (
                <ExternalLink href={item.url}>{/linkedin\.com|lnkd\.in/.test(item.url) ? 'Ver publicação' : 'Validar'}</ExternalLink>
              ) : (
                <Pending>Link de validação a adicionar</Pending>
              )}
            </div>
            {isEditing && (
              <div className="mt-2 flex gap-2 border-t border-rule pt-2">
                <button type="button" className="min-h-11 px-3 font-medium underline" onClick={() => setSelected(item)}>
                  Editar
                </button>
                <button
                  type="button"
                  className="min-h-11 px-3 font-medium underline"
                  onClick={() => window.confirm(`Remover "${item.name}"?`) && draft.remove(item.id)}
                >
                  Remover
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

function Filter(props: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {props.label}
      <select
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        className="min-h-11 rounded-paper border border-rule bg-sheet px-3"
      >
        <option value="">Todas</option>
        {props.options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}
