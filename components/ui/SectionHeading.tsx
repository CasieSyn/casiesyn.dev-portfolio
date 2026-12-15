import parser from 'html-react-parser'

interface SectionHeadingProps {
  // Short label beside the sheet number. Leave it out when it would only
  // repeat the title below it.
  miniTitle?: string
  title: string
  variant?: string
  // Two-digit section number shown before the label, e.g. "02"
  index?: string
}

export default function SectionHeading({ miniTitle, title, variant, index }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${variant ? variant : ''}`}>
      {(index || miniTitle) && (
        <p className="mini-title">
          {index && <span className="mini-index">{index}</span>}
          {miniTitle && <span>{miniTitle}</span>}
        </p>
      )}
      <h2>{parser(title)}</h2>
    </div>
  )
}
