import { useTranslation } from '../contexts/LanguageContext'

export default function AboutSection() {
  const { t } = useTranslation()

  return (
    <section id="about" className="py-20 md:py-32 px-6 border-t-2 border-charcoal">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <h2 className="font-display text-5xl md:text-7xl text-charcoal tracking-wide">
            {t('about.title')}
          </h2>
          <div className="mt-8 space-y-6 text-base md:text-lg text-charcoal/80 leading-relaxed">
            {t('about.paragraphs').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
