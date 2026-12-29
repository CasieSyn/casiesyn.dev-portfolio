import type { Metadata } from 'next'
import { pageShare } from '@/lib/pageShare'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { blogPosts } from '@/data/blogData'
import PageHero from '@/components/ui/PageHero'

const description =
  'Insights, tutorials, and lessons learned from building web applications — by Casey Sinoy.'

export const metadata: Metadata = {
  title: 'Blog',
  description,
  alternates: {
    canonical: '/blog',
  },
  ...pageShare({ title: 'Blog', description, path: '/blog' }),
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogPage() {
  // Newest first. Dates are YYYY-MM-DD, so comparing them as text sorts them
  // by time. The copy ([...]) keeps the shared list in its own order.
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <PageHero
        title="Blog"
        subtitle="Insights, tutorials, and lessons learned from building web applications."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />
      <section className="blog-section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post, index) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="blog-card"
              >
                <div className="blog-card-image">
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      width={600}
                      height={340}
                      priority={index === 0}
                    />
                  ) : (
                    <div className="blog-thumb-placeholder">
                      <Icon icon="bi:journal-text" />
                    </div>
                  )}
                  <span className="blog-card-category">{post.category}</span>
                </div>
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span>
                      <Icon icon="bi:calendar3" />
                      {formatDate(post.date)}
                    </span>
                    <span>
                      <Icon icon="bi:clock" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="blog-card-title">{post.title}</h2>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div className="blog-card-tags">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="blog-tag">{tag}</span>
                    ))}
                  </div>
                  <span className="blog-read-more">
                    Read Article <Icon icon="bi:arrow-right" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
