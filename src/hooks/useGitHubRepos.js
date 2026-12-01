import { useEffect, useState } from 'react'

const GITHUB_USER = 'markonahlegends-create'
let cachedRepos = null
let inFlight = null

export async function fetchGitHubRepos() {
  if (cachedRepos) return cachedRepos
  if (inFlight) return inFlight

  inFlight = fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`)
    .then((res) => {
      if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
      return res.json()
    })
    .then((data) => {
      if (!Array.isArray(data)) throw new Error('Unexpected GitHub API response')
      cachedRepos = data
      return data
    })
    .catch((err) => {
      console.error('Failed to fetch GitHub repos:', err)
      return []
    })
    .finally(() => {
      inFlight = null
    })

  return inFlight
}

/**
 * Fetch all public repos of the account (updates on mount, cached per session).
 * @returns {{ repos: Array, loading: boolean, error: boolean }}
 */
export function useGitHubRepos() {
  const [repos, setRepos] = useState(cachedRepos || [])
  const [loading, setLoading] = useState(!cachedRepos)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    if (cachedRepos) {
      setRepos(cachedRepos)
      setLoading(false)
      return undefined
    }
    fetchGitHubRepos().then((data) => {
      if (cancelled) return
      setRepos(data)
      setError(data.length === 0)
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return { repos, loading, error }
}
