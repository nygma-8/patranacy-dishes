import Reveal from './Reveal'

interface Props {
  eyebrow: string
  title: string
  /** Optional italic-emphasised middle words, e.g. "Memorable occasions." */
  titleItalic?: string
  intro?: string
  align?: 'left' | 'center'
  id?: string
}

/** Editorial section heading: gold eyebrow + serif display title. */
export default function SectionHeading({ eyebrow, title, titleItalic, intro, align = 'left', id }: Props) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : ''
  return (
    <Reveal className={`max-w-2xl ${alignCls}`}>
      <p className="eyebrow" id={id}>
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
        {title}
        {titleItalic && (
          <>
            {' '}
            <em className="font-display italic text-gold-deep">{titleItalic}</em>
          </>
        )}
      </h2>
      {intro && <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">{intro}</p>}
    </Reveal>
  )
}