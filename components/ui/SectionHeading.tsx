import parser from 'html-react-parser'

interface SectionHeadingProps {
  title: string
}

export default function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2>{parser(title)}</h2>
    </div>
  )
}
