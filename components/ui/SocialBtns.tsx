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
      {socialBtns?.map((item, index) => {
        // Extract platform name from icon (e.g., "fa-brands:facebook-f" -> "Facebook")
        const platformName = item.icon.split(':')[1]?.split('-')[0] || 'social'
        const formattedName = platformName.charAt(0).toUpperCase() + platformName.slice(1)

        return (
          <a
            className={item.iconBgClass}
            href={item.href}
            key={index}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit my ${formattedName} profile`}
          >
            <Icon icon={item.icon} aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )
}
