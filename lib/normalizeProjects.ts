import type { PersonalProject, Project, UnifiedProject } from '@/types'

function parseFeatures(description: string): string[] {
  const features: string[] = []
  const cleanDesc = description
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<strong>/gi, '')
    .replace(/<\/strong>/gi, '')
    .replace(/<[^>]*>/g, '')

  const bulletMatches = cleanDesc.match(/•\s*([^•\n]+)/g)
  if (bulletMatches) {
    bulletMatches.forEach((match) => {
      const cleaned = match.replace(/•\s*/, '').trim()
      if (cleaned.length > 0 && cleaned.length < 100) {
        features.push(cleaned)
      }
    })
  }
  return features
}

export function normalizePersonalProject(p: PersonalProject): UnifiedProject {
  return {
    id: p.id,
    thumbUrl: p.thumbUrl,
    title: p.title,
    description: p.tagline,
    fullDescription: p.description,
    category: 'Side Project',
    techStack: p.techStack,
    liveUrl: p.liveUrl,
    githubUrl: p.githubUrl,
    challenge: p.challenge,
    approach: p.approach,
    impact: p.impact,
    features: p.features,
    status: p.status,
    role: p.role,
  }
}

export function normalizeClientProject(p: Project): UnifiedProject {
  const { details } = p
  const techStack = details.languages
    ? details.languages.split(', ').map((l) => l.trim())
    : []
  const fullUrl = details.url
    ? details.url.startsWith('http')
      ? details.url
      : `https://${details.url}`
    : ''

  return {
    id: p.id,
    thumbUrl: p.thumbUrl,
    title: p.title,
    // subTitle holds the industry only. The country comes from its own field,
    // and the status is shown as a badge, so neither is typed into the string.
    description: details.country ? `${p.subTitle}, ${details.country}` : p.subTitle,
    fullDescription: details.description,
    category: 'Client Work',
    techStack,
    liveUrl: fullUrl,
    challenge: details.challenge,
    approach: details.approach,
    impact: details.impact,
    features: parseFeatures(details.description),
    status: p.status,
    role: details.role,
    platform: details.platform,
    country: details.country,
  }
}

export function getAllUnifiedProjects(
  personal: PersonalProject[],
  client: Project[]
): UnifiedProject[] {
  return [
    ...personal.map(normalizePersonalProject),
    ...client.map(normalizeClientProject),
  ]
}
