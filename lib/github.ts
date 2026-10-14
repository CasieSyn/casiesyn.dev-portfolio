// Commit counts for the flagship repos shown on the home page.
// The repos are private, so this needs GITHUB_TOKEN (a fine-grained token limited
// to those repos with read-only Contents access; it stays on the server). Without
// it, or if GitHub fails, counts are skipped
// and the cards render without a commit badge.

const REVALIDATE_SECONDS = 60 * 60 * 6

async function getCommitCount(repo: string, token: string): Promise<number | null> {
  try {
    // Asking for 1 commit per page makes the "last" page number equal the total
    const res = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=1`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
      },
      next: { revalidate: REVALIDATE_SECONDS },
    })
    if (!res.ok) return null

    const lastPage = res.headers.get('link')?.match(/[?&]page=(\d+)>; rel="last"/)
    if (lastPage) return Number(lastPage[1])

    // No "last" link means everything fit on one page: 0 or 1 commit
    const commits: unknown[] = await res.json()
    return commits.length
  } catch {
    return null
  }
}

export async function getCommitCounts(repos: string[]): Promise<Record<string, number>> {
  const token = process.env.GITHUB_TOKEN
  if (!token || repos.length === 0) return {}

  const counts = await Promise.all(repos.map((repo) => getCommitCount(repo, token)))
  const result: Record<string, number> = {}
  repos.forEach((repo, i) => {
    const count = counts[i]
    if (count !== null && count > 0) result[repo] = count
  })
  return result
}
