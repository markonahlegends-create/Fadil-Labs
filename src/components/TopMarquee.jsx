import { useEffect, useRef, useMemo } from 'react'
import { gsap } from 'gsap'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import { useTranslation } from '../contexts/LanguageContext'
import projectsData from '../data/projects.json'

// Shown when the GitHub API is unreachable or rate-limited so the
// marquee never renders empty.
const FALLBACK_REPOS = projectsData.map((project) => ({
  name: project.name,
  html_url: project.vercelUrl || 'https://github.com/markonahlegends-create',
}))

export default function TopMarquee() {
  const marqueeRef = useRef(null)
  const contentRef = useRef(null)
  const { repos, loading } = useGitHubRepos()
  const { t } = useTranslation()

  const sourceItems = repos.length > 0 ? repos : FALLBACK_REPOS

  const repeatedRepos = useMemo(
    () => [...sourceItems, ...sourceItems, ...sourceItems, ...sourceItems],
    [sourceItems]
  )

  useEffect(() => {
    const ctx = gsap.context(() => {
      const marquee = marqueeRef.current
      const content = contentRef.current
      if (!marquee || !content) return undefined

      const width = content.offsetWidth
      if (width === 0) return undefined

      gsap.set(content, { x: 0 })
      const tween = gsap.to(content, {
        x: -width,
        duration: width / 60,
        ease: 'none',
        repeat: -1,
      })

      const pause = () => tween.pause()
      const resume = () => tween.resume()

      marquee.addEventListener('mouseenter', pause)
      marquee.addEventListener('mouseleave', resume)

      return () => {
        marquee.removeEventListener('mouseenter', pause)
        marquee.removeEventListener('mouseleave', resume)
      }
    })

    return () => ctx.revert()
  }, [sourceItems])

  return (
    <div ref={marqueeRef} className="w-full bg-rust overflow-hidden cursor-pointer">
      <div className="flex whitespace-nowrap">
        <div
          ref={contentRef}
          className="flex items-center gap-6 px-4 py-2 text-cream font-display text-2xl md:text-3xl tracking-wide"
        >
          {loading
            ? [...Array(12)].map((_, i) => (
                <span key={i} className="flex items-center gap-6">
                  {t('archive.loading')}
                  <span className="inline-block h-2 w-2 rounded-full bg-cream" />
                </span>
              ))
            : repeatedRepos.map((repo, i) => (
                <a
                  key={`${repo.name}-${i}`}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-6 hover:underline underline-offset-4 decoration-cream/60"
                >
                  {repo.name.toUpperCase()}
                  <span className="inline-block h-2 w-2 rounded-full bg-cream" />
                </a>
              ))}
        </div>
      </div>
    </div>
  )
}
