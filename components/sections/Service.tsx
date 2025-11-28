import { Icon } from '@iconify/react'
import SectionHeading from '@/components/ui/SectionHeading'
import Ratings from '@/components/ui/Ratings'
import type { ServiceData } from '@/types'

interface ServiceProps {
  data: ServiceData
}

export default function Service({ data }: ServiceProps) {
  const { sectionHeading, allService } = data

  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading miniTitle={sectionHeading.miniTitle} title={sectionHeading.title} />
        <div className="row gy-5">
          {allService?.map((item, index) => (
            <div className="col-sm-6 col-lg-3" key={index}>
              <div
                className="services-box"
                style={{ backgroundImage: `url(${item.imgUrl})` }}
                data-aos="fade-up"
                data-aos-duration="400"
              >
                <div className="services-body">
                  <div className="icon">
                    <Icon icon={item.icon} />
                  </div>
                  <h5>{item.title}</h5>
                  <p>{item.subTitle}</p>
                  <div className="rating-wrap">
                    <Ratings ratings={item.ratings} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
