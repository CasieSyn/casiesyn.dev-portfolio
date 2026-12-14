import type { Metadata } from 'next'

// Share-card data for a top-level page (Projects, Experience, Blog).
// A page that sets no `openGraph` of its own inherits the home page's whole
// card, including the home URL, so a shared /projects link looked like a link
// to the home page. Next.js replaces `openGraph` as one block (it does not
// merge field by field), which is why the image is repeated here.
const SHARE_IMAGE = {
  url: '/images/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Casey Sinoy - Full Stack Developer',
}

export function pageShare({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  const fullTitle = `${title} | Casey Sinoy`
  return {
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: 'Casey Sinoy - Full Stack Developer Portfolio',
      url: path,
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [SHARE_IMAGE.url],
    },
  }
}
