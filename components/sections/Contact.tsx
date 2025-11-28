import Image from 'next/image'
import SocialBtns from '@/components/ui/SocialBtns'
import ContactInfo from '@/components/ui/ContactInfo'
import ContactForm from '@/components/ui/ContactForm'
import type { ContactData, SocialButton } from '@/types'

interface ContactProps {
  data: ContactData
  socialData: SocialButton[]
}

export default function Contact({ data, socialData }: ContactProps) {
  const { sectionHeading, contactImg, contactInfo } = data

  return (
    <section id="contactus" className="section contactus-section">
      <div className="container">
        <div className="contactus-box rounded oveflow-hidden gray-bg">
          <div className="row g-0 p-4 p-lg-5">
            <div className="col-lg-4" />
            <div className="col-lg-8">
              <div
                className="contactus-title"
                data-aos="fade-up"
                data-aos-duration="400"
              >
                <h5>{sectionHeading.title}</h5>
                <p className="m-0">{sectionHeading.subTitle}</p>
              </div>
            </div>
          </div>
          <div className="row g-0 contactus-form p-4 p-lg-5 flex-row-reverse">
            <div className="col-lg-8">
              <div className="contact-form">
                <ContactForm />
              </div>
            </div>
            <div className="col-lg-4 pe-md-5">
              <div className="contact-banner d-none d-lg-block">
                <Image
                  src={contactImg}
                  alt="Contact"
                  width={400}
                  height={400}
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
              <ContactInfo contactInfoData={contactInfo} />
              <SocialBtns socialBtns={socialData} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
