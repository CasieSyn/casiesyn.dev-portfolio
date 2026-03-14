'use client'

import { useState, useCallback } from 'react'
import { Icon } from '@iconify/react'

interface ShareArticleProps {
  title: string
  url: string
}

export default function ShareArticle({ title, url }: ShareArticleProps) {
  const [copied, setCopied] = useState(false)
  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [url])

  return (
    <div className="blog-share">
      <h4 className="blog-share-title">Share This Article</h4>
      <div className="blog-share-icons">
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="share-icon"
          aria-label="Share on Facebook"
        >
          <Icon icon="bi:facebook" />
        </a>
        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="share-icon"
          aria-label="Share on Twitter"
        >
          <Icon icon="bi:twitter-x" />
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="share-icon"
          aria-label="Share on LinkedIn"
        >
          <Icon icon="bi:linkedin" />
        </a>
        <button
          type="button"
          className={`share-icon${copied ? ' copied' : ''}`}
          onClick={copyLink}
          aria-label="Copy link"
        >
          <Icon icon={copied ? 'bi:check-lg' : 'bi:link-45deg'} />
        </button>
      </div>
    </div>
  )
}
