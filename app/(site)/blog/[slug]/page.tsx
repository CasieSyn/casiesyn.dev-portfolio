import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { Icon } from '@iconify/react'
import { blogPosts } from '@/data/blogData'
import BlogTableOfContents from '@/components/ui/BlogTableOfContents'
import ShareArticle from '@/components/ui/ShareArticle'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

function findPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug) || null
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://caseysinoy.dev'

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = findPost(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  const postUrl = `${SITE_URL}/blog/${post.slug}`
  const imageUrl = post.coverImage ? `${SITE_URL}${post.coverImage}` : `${SITE_URL}/images/og-image.png`

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: postUrl,
      type: 'article',
      publishedTime: post.date,
      authors: ['Casey Sinoy'],
      tags: post.tags,
      images: [
        {
          url: imageUrl,
          // size is stated only for the site's own 1200x630 card
          ...(post.coverImage ? {} : { width: 1200, height: 630 }),
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = findPost(slug)

  if (!post) {
    notFound()
  }

  const tocItems = post.content
    .filter((section) => section.type === 'heading')
    .map((section) => ({
      id: slugify(section.content),
      title: section.content,
    }))

  const currentIndex = blogPosts.findIndex((p) => p.slug === slug)
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 3)

  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null

  return (
    <article className="blog-detail-page" style={{ paddingTop: '140px' }}>
      <div className="container">
        <Breadcrumbs
          className="detail-breadcrumbs"
          items={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: post.title }]}
        />

        {post.coverImage && (
          <div className="blog-detail-cover">
            <Image
              src={post.coverImage}
              alt={post.title}
              width={1200}
              height={600}
              priority
            />
          </div>
        )}

        <header className="blog-detail-header">
          <span className="blog-detail-category">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="blog-detail-meta">
            <span>
              <Icon icon="bi:calendar3" />
              {formatDate(post.date)}
            </span>
            <span>
              <Icon icon="bi:clock" />
              {post.readTime}
            </span>
          </div>
          <div className="blog-detail-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="blog-tag">{tag}</span>
            ))}
          </div>
        </header>

        <div className="blog-detail-layout">
          <div className="blog-detail-content">
            {post.content.map((section, idx) => {
              switch (section.type) {
                case 'heading':
                  return (
                    <h2 key={idx} id={slugify(section.content)}>
                      {section.content}
                    </h2>
                  )
                case 'paragraph':
                  return <p key={idx}>{section.content}</p>
                case 'quote':
                  return (
                    <blockquote key={idx}>
                      <Icon icon="bi:quote" className="quote-icon" />
                      <p>{section.content}</p>
                      {section.attribution && <footer>{section.attribution}</footer>}
                    </blockquote>
                  )
                case 'list':
                  return (
                    <div key={idx} className="blog-list-section">
                      <p>{section.content}</p>
                      <ul>
                        {section.items?.map((item, i) => (
                          <li key={i}>
                            <Icon icon="bi:check-circle-fill" className="list-icon" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                case 'image':
                  return (
                    <div key={idx} className="blog-content-image">
                      <Image
                        src={section.content}
                        alt={section.alt || ''}
                        width={800}
                        height={450}
                      />
                    </div>
                  )
                case 'recognition':
                  return (
                    <aside key={idx} className="blog-recognition">
                      <span className="blog-recognition-eyebrow">
                        <Icon icon="bi:star-fill" />
                        {section.eyebrow || 'Featured In'}
                      </span>
                      {section.outlet && (
                        <h2 className="blog-recognition-outlet">{section.outlet}</h2>
                      )}
                      {section.content && (
                        <p className="blog-recognition-quote">&ldquo;{section.content}&rdquo;</p>
                      )}
                      {section.outletUrl && (
                        <a
                          className="blog-recognition-cta"
                          href={section.outletUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {section.ctaLabel || 'Read the feature'}
                          <Icon icon="bi:arrow-up-right" />
                        </a>
                      )}
                    </aside>
                  )
                default:
                  return null
              }
            })}

            {post.sourceUrl && (
              <div className="blog-detail-source">
                <Icon icon="bi:link-45deg" />
                <span>{post.sourcePrefix || 'Originally featured on'} </span>
                <a
                  href={post.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {post.sourceLabel || 'Source'}
                </a>
              </div>
            )}

            {/* Share This Article */}
            <ShareArticle title={post.title} url={`${SITE_URL}/blog/${post.slug}`} />
          </div>

          <aside className="blog-detail-sidebar">
            <BlogTableOfContents items={tocItems} />
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        {(prevPost || nextPost) && (
          <div className="blog-prev-next">
            {prevPost ? (
              <Link href={`/blog/${prevPost.slug}`} className="prev-next-card prev">
                <span className="prev-next-label">
                  <Icon icon="bi:arrow-left" />
                  Previous
                </span>
                <span className="prev-next-title">{prevPost.title}</span>
              </Link>
            ) : (
              <div />
            )}
            {nextPost ? (
              <Link href={`/blog/${nextPost.slug}`} className="prev-next-card next">
                <span className="prev-next-label">
                  Next
                  <Icon icon="bi:arrow-right" />
                </span>
                <span className="prev-next-title">{nextPost.title}</span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        )}

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <div className="blog-related">
            <h3 className="blog-related-title">Related Articles</h3>
            <div className="blog-related-grid">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="blog-related-card"
                >
                  <div className="related-card-image">
                    {related.coverImage ? (
                      <Image
                        src={related.coverImage}
                        alt={related.title}
                        width={400}
                        height={220}
                      />
                    ) : (
                      <div className="related-thumb-placeholder">
                        <Icon icon="bi:journal-text" />
                      </div>
                    )}
                  </div>
                  <div className="related-card-body">
                    <span className="related-card-category">{related.category}</span>
                    <h4>{related.title}</h4>
                    <div className="related-card-meta">
                      <span>{formatDate(related.date)}</span>
                      <span>{related.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="blog-detail-footer">
          <Link href="/blog" className="blog-back-btn">
            <Icon icon="bi:arrow-left" />
            All Posts
          </Link>
        </div>
      </div>
    </article>
  )
}
