let cachedRepos = null

export async function fetchGitHubRepos() {
  if (cachedRepos) return cachedRepos

  try {
    const res = await fetch('https://api.github.com/users/markonahlegends-create/repos?sort=updated&per_page=30')
    if (!res.ok) throw new Error('GitHub API error')
    const data = await res.json()
    cachedRepos = data
    return data
  } catch (err) {
    console.error('Failed to fetch GitHub repos:', err)
    return []
  }
}
