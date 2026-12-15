import Image from 'next/image'
import parser from 'html-react-parser'
import SocialBtns from '@/components/ui/SocialBtns'
import ContactInfo from '@/components/ui/ContactInfo'
import ContactForm from '@/components/ui/ContactForm'
import LotFrame from '@/components/ui/LotFrame'
import type { ContactData, SocialButton } from '@/types'

interface ContactProps {
  data: ContactData
  socialData: SocialButton[]
}

export default function Contact({ data, socialData }: ContactProps) {
  const { sectionHeading, contactImg, contactInfo } = data
  const fallbackEmail = contactInfo.find((item) => item.email)?.email

  return (
    <section id="contactus" className="section contactus-section">
      <div className="container">
        <div className="contactus-box">
          <div className="contactus-aside">
            <LotFrame
              className="contact-banner"
              points={[
                [6, 0],
                [100, 6],
                [92, 100],
                [0, 92],
              ]}
            >
              <Image
                src={contactImg}
                alt="Casey Sinoy"
                width={400}
                height={514}
                sizes="(max-width: 991px) 0px, 300px"
              />
            </LotFrame>
            <ContactInfo contactInfoData={contactInfo} />
            <SocialBtns socialBtns={socialData} />
          </div>
          <div className="contactus-main">
            <div className="contactus-title">
              {/* Number only: a "Contact" label would repeat the title */}
              <p className="mini-title">
                <span className="mini-index">07</span>
              </p>
              <h2>{parser(sectionHeading.title)}</h2>
              <p className="contactus-sub">{sectionHeading.subTitle}</p>
            </div>
            <div className="contact-form">
              <ContactForm fallbackEmail={fallbackEmail} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
