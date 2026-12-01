import { ExternalLink, Star } from 'lucide-react'
import projectsData from '../data/projects.json'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import { useTranslation } from '../contexts/LanguageContext'
import { GitHubIcon } from './icons'

const normalize = (value = '') => String(value).toLowerCase().replace(/[^a-z0-9]/g, '')

const LANGUAGE_COLORS = {
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  Python: '#3572A5',
  Astro: '#FF5A03',
  HTML: '#E34C26',
  CSS: '#563D7C',
  PHP: '#4F5D95',
  Go: '#00ADD8',
  Rust: '#DEA584',
  Java: '#B07219',
  'C++': '#F34B7D',
  Shell: '#89E051',
}

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' })

const monogram = (name = '') => {
  const words = name.split(/[^A-Za-z0-9]+/).filter(Boolean)
  const letters = words.slice(0, 2).map((word) => word[0])
  return letters.join('').toUpperCase() || 'GH'
}

function FallbackVisual({ name, language }) {
  const accent = LANGUAGE_COLORS[language] || '#DC4E34'

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-charcoal"
      style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(249,244,238,0.18) 1.25px, transparent 0)',
        backgroundSize: '22px 22px',
      }}
    >
      <span
        className="absolute -right-6 -bottom-8 font-display text-[10rem] leading-none select-none"
        style={{ color: 'rgba(249,244,238,0.06)' }}
        aria-hidden="true"
      >
        {monogram(name)}
      </span>
      <GitHubIcon className="h-8 w-8 text-cream/40" />
      <span className="mt-3 font-display text-5xl md:text-6xl tracking-wide text-cream">
        {monogram(name)}
      </span>
      <span
        className="mt-3 rounded-full border border-cream/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em]"
        style={{ color: accent }}
      >
        {language || 'GitHub'}
      </span>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="rounded-[36px] border-2 border-charcoal/15 overflow-hidden bg-charcoal/5">
      <div className="aspect-[4/3] animate-pulse bg-charcoal/10" />
      <div className="p-6 md:p-7">
        <div className="h-6 w-2/3 animate-pulse rounded bg-charcoal/10" />
        <div className="mt-3 h-4 w-full animate-pulse rounded bg-charcoal/10" />
        <div className="mt-2 h-4 w-4/5 animate-pulse rounded bg-charcoal/10" />
        <div className="mt-5 h-9 w-36 animate-pulse rounded-full bg-charcoal/10" />
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  const { t } = useTranslation()
  const { repos, loading } = useGitHubRepos()

  // Merge every public GitHub repo with the curated metadata that exists
  // for it (screenshots, hand-written taglines, categories, metrics).
  const usedCuratedIds = new Set()
  const repoCards = repos.map((repo) => {
    const key = normalize(repo.name)
    const curated = projectsData.find((project) => normalize(project.name) === key)
    if (curated) usedCuratedIds.add(curated.id)

    const liveUrl = repo.homepage || curated?.vercelUrl || null

    return {
      key: `repo-${repo.id}`,
      name: repo.name,
      image: curated?.image || null,
      category: curated?.category || repo.language || 'GitHub',
      tagline: curated?.tagline || repo.description || t('projects.noDescription', 'No description provided.'),
      metric: curated?.metric || null,
      year: curated?.year || (repo.created_at ? String(new Date(repo.created_at).getFullYear()) : ''),
      updated: repo.updated_at ? fmtDate(repo.updated_at) : null,
      stars: repo.stargazers_count ?? 0,
      language: repo.language || null,
      liveUrl,
      codeUrl: repo.html_url,
    }
  })

  // Curated projects that don't map to any GitHub repo (e.g. deployed work)
  const extraCards = projectsData
    .filter((project) => !usedCuratedIds.has(project.id))
    .map((project) => ({
      key: `curated-${project.id}`,
      name: project.name,
      image: project.image || null,
      category: project.category,
      tagline: project.tagline,
      metric: project.metric || null,
      year: project.year,
      updated: null,
      stars: null,
      language: null,
      liveUrl: project.vercelUrl || null,
      codeUrl: null,
    }))

  // Cards with a real screenshot first (stable order keeps newest first
  // within each group), then everything else in update order.
  const cards = [...repoCards, ...extraCards].sort(
    (a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image))
  )

  return (
    <section id="projects" className="py-20 md:py-32 px-6 border-t-2 border-charcoal">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-5xl md:text-7xl text-charcoal tracking-wide">
              {t('projects.title')}
            </h2>
            <p className="mt-4 text-lg text-charcoal/70">
              {t('projects.subtitle')}
            </p>
          </div>
          <a
            href="https://github.com/markonahlegends-create?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-cream px-4 py-2 text-xs font-bold uppercase tracking-wider text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
          >
            <GitHubIcon className="h-4 w-4" />
            {t('projects.viewAll', 'View all on GitHub')}
          </a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(6)].map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((card) => {
              const primaryUrl = card.liveUrl || card.codeUrl || '#'

              return (
                <article
                  key={card.key}
                  className="group relative flex flex-col overflow-hidden rounded-[36px] border-2 border-charcoal bg-cream transition-shadow duration-300 hover:shadow-[8px_8px_0px_0px_rgba(26,26,26,1)]"
                >
                  <a
                    href={primaryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="relative block aspect-[4/3] overflow-hidden border-b-2 border-charcoal bg-charcoal/10"
                    aria-label={card.name}
                  >
                    {card.image ? (
                      <img
                        src={card.image}
                        alt={card.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    ) : (
                      <FallbackVisual name={card.name} language={card.language} />
                    )}
                    <span className="absolute left-4 top-4 rounded-full border-2 border-charcoal bg-cream px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-charcoal">
                      {card.category}
                    </span>
                  </a>

                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-charcoal tracking-wide group-hover:text-rust transition-colors break-words">
                      {card.name.toUpperCase()}
                    </h3>
                    <p className="mt-2 text-sm text-charcoal/70 leading-relaxed line-clamp-2 min-h-[2.5rem]">
                      {card.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-charcoal/60">
                      {card.year && <span className="font-mono">{card.year}</span>}
                      {card.updated && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-charcoal/30" />
                          <span className="font-mono">{card.updated}</span>
                        </>
                      )}
                      {card.language && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-charcoal/30" />
                          <span className="font-semibold uppercase tracking-wider">{card.language}</span>
                        </>
                      )}
                      {typeof card.stars === 'number' && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-charcoal/30" />
                          <span className="inline-flex items-center gap-1 font-semibold text-charcoal/60">
                            <Star className="h-3.5 w-3.5 fill-rust text-rust" />
                            {card.stars}
                          </span>
                        </>
                      )}
                      {card.metric && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-charcoal/30" />
                          <span className="font-semibold text-rust">{card.metric}</span>
                        </>
                      )}
                    </div>

                    <div className="mt-auto flex items-center gap-3 pt-5">
                      {card.liveUrl && (
                        <a
                          href={card.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-charcoal px-4 py-2 text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:border-rust hover:bg-rust"
                        >
                          {t('projects.live', 'Live Demo')}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      {card.codeUrl && (
                        <a
                          href={card.codeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal bg-cream px-4 py-2 text-xs font-bold uppercase tracking-wider text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          {t('projects.code', 'Code')}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
