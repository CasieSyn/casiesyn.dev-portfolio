import type { ContactInfo as ContactInfoType } from '@/types'

interface ContactInfoProps {
  contactInfoData: ContactInfoType[]
}

export default function ContactInfo({ contactInfoData }: ContactInfoProps) {
  return (
    <div className="contact-info">
      {contactInfoData.map((item, index) => (
        <div
          className="contact-info-in"
          key={index}
        >
          <span className="contact-info-label">{item.title}</span>
          {item.email && <a href={`mailto:${item.email}`}>{item.email}</a>}
          {item.tel && <a href={`tel:${item.tel}`}>{item.tel}</a>}
        </div>
      ))}
    </div>
  )
}
