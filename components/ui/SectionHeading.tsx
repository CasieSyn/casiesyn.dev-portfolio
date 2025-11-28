import parser from 'html-react-parser'

interface SectionHeadingProps {
  miniTitle: string
  title: string
  variant?: string
}

export default function SectionHeading({ miniTitle, title, variant }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${variant ? variant : ''}`}>
      <h6
        data-aos={variant === 'text-center' ? 'fade-up' : 'fade-right'}
        data-aos-duration="400"
      >
        <span>{miniTitle}</span>
      </h6>
      <h2>{parser(title)}</h2>
    </div>
  )
}
