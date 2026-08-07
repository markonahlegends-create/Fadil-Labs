import { useEffect, useState } from 'react'
import { fetchGitHubRepos } from '../hooks/useGitHubRepos'
import { useTranslation } from '../contexts/LanguageContext'

export default function ArchiveSection() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const { t } = useTranslation()

  useEffect(() => {
    fetchGitHubRepos().then((data) => {
      setRepos(data)
      setLoading(false)
    })
  }, [])

  const sorted = [...repos].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))

  return (
    <section id="archive" className="py-20 md:py-32 px-6 border-t-2 border-charcoal">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="font-display text-5xl md:text-7xl text-charcoal tracking-wide">
            {t('archive.title')}
          </h2>
          <p className="mt-4 text-lg text-charcoal/70">
            {t('archive.subtitle')}
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="border-b border-charcoal/20 py-6 md:py-8">
                <div className="flex items-center gap-6 md:gap-10">
                  <div className="w-8 h-4 bg-charcoal/10 rounded animate-pulse" />
                  <div className="flex-1">
                    <div className="h-5 bg-charcoal/10 rounded w-1/3 animate-pulse" />
                    <div className="h-4 bg-charcoal/10 rounded w-2/3 mt-2 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col">
            {sorted.map((repo, index) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center justify-between border-b border-charcoal/20 py-6 md:py-8 transition-colors hover:bg-charcoal/5 gap-4"
              >
                <div className="flex flex-1 items-center gap-6 md:gap-10">
                  <span className="text-sm font-mono text-charcoal/50 w-8 flex-shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl md:text-2xl font-bold text-charcoal group-hover:text-rust transition-colors truncate">
                        {repo.name}
                      </h3>
                      {repo.language && (
                        <span className="flex-shrink-0 rounded-full border-2 border-charcoal bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wider text-charcoal">
                          {repo.language}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-charcoal/70 max-w-2xl line-clamp-1">
                      {repo.description || 'No description provided.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 pl-14 sm:pl-0">
                  <span className="text-xs font-mono text-charcoal/50">
                    {new Date(repo.updated_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-charcoal/60">
                    <span className="inline-block h-2 w-2 rounded-full bg-rust" />
                    {repo.stargazers_count} stars
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
