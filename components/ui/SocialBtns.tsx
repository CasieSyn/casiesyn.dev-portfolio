import { Icon } from '@iconify/react'
import type { SocialButton } from '@/types'

interface SocialBtnsProps {
  variant?: string
  socialBtns: SocialButton[]
}

export default function SocialBtns({ variant, socialBtns }: SocialBtnsProps) {
  return (
    <div
      className={`social-icon ${variant ? variant : ''}`}
      data-aos="zoom-in"
      data-aos-duration="1200"
      data-aos-delay="300"
    >
      {socialBtns?.map((item, index) => (
        <a
          className={item.iconBgClass}
          href={item.href}
          key={index}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon icon={item.icon} />
        </a>
      ))}
    </div>
  )
}
