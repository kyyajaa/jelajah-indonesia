import Reveal from './Reveal'

interface Props {
  eyebrow: string
  judul: string
  deskripsi?: string
  align?: 'left' | 'center'
  light?: boolean
}

export default function SectionHeader({ eyebrow, judul, deskripsi, align = 'center', light }: Props) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className={`heading-lg mt-4 ${light ? 'text-white' : ''}`}>{judul}</h2>
      {deskripsi && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-white/70' : 'text-muted'}`}>{deskripsi}</p>
      )}
    </Reveal>
  )
}
