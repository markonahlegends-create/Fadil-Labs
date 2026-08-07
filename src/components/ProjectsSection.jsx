import projectsData from '../data/projects.json'
import { useTranslation } from '../contexts/LanguageContext'

export default function ProjectsSection() {
  const { t } = useTranslation()

  return (
    <section className="py-20 md:py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="font-display text-5xl md:text-7xl text-charcoal tracking-wide">
            {t('projects.title')}
          </h2>
          <p className="mt-4 text-lg text-charcoal/70">
            {t('projects.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project) => (
            <a
              key={project.id}
              href={project.vercelUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="group relative block rounded-[36px] border-2 border-charcoal overflow-hidden bg-charcoal/5 hover:bg-charcoal/10 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden bg-charcoal/10">
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-xl sm:text-2xl md:text-3xl text-charcoal tracking-wide group-hover:text-rust transition-colors">
                      {project.name.toUpperCase()}
                    </h3>
                    <p className="mt-2 text-sm text-charcoal/70">{project.tagline}</p>
                  </div>
                  <span className="flex-shrink-0 rounded-full border-2 border-charcoal bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wider text-charcoal self-start">
                    {project.category}
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-xs font-mono text-charcoal/50">{project.year}</span>
                  <span className="h-1 w-1 rounded-full bg-charcoal/30" />
                  <span className="text-xs font-semibold text-rust">{project.metric}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
