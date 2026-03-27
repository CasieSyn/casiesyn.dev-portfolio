import type { MetadataRoute } from 'next'
import { homePageData } from '@/data/homePageData'
import { blogPosts } from '@/data/blogData'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://caseysinoy.dev'
  const lastUpdated = new Date('2026-03-27')

  const personalProjectUrls: MetadataRoute.Sitemap = homePageData.personalProjects.allProjects.map(
    (project) => ({
      url: `${baseUrl}/projects/${project.id}`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  )

  const clientProjectUrls: MetadataRoute.Sitemap = homePageData.projects.allProjects.map(
    (project) => ({
      url: `${baseUrl}/projects/${project.id}`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  )

  const blogUrls: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [
    {
      url: baseUrl,
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/experience`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: lastUpdated,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...personalProjectUrls,
    ...clientProjectUrls,
    ...blogUrls,
  ]
}
