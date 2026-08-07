import { useState, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowRight, Check, Globe, Cpu, Zap } from 'lucide-react'
import { useTranslation } from '../contexts/LanguageContext'

const SERVICES = [
  {
    id: 'web',
    icon: Globe,
    frontTech: ['React', 'Vite', 'Next.js', 'TypeScript', 'Tailwind CSS', 'PageSpeed'],
    backValueKey: 'services.web.backValue',
    readyKey: 'services.web.ready',
  },
  {
    id: 'ai',
    icon: Cpu,
    frontTech: ['Runway', 'Midjourney', 'Pika', 'LLM', 'Workflow Automation'],
    backValueKey: 'services.ai.backValue',
    readyKey: 'services.ai.ready',
  },
  {
    id: 'auto',
    icon: Zap,
    frontTech: ['LangChain', 'OpenAI', 'n8n', 'Zapier', 'RAG', 'Custom Agents'],
    backValueKey: 'services.auto.backValue',
    readyKey: 'services.auto.ready',
  },
]

function FlipCard({ service, isFlipped, onToggle }) {
  const { t } = useTranslation()
  const cardRef = useRef(null)
  const serviceData = {
    web: { title: t('services.web.title'), description: t('services.web.description'), frontTagline: t('services.web.frontTagline') },
    ai: { title: t('services.ai.title'), description: t('services.ai.description'), frontTagline: t('services.ai.frontTagline') },
    auto: { title: t('services.auto.title'), description: t('services.auto.description'), frontTagline: t('services.auto.frontTagline') },
  }[service.id]
  const backValue = t(service.backValueKey)
  const ready = t(service.readyKey)

  const handleFlip = () => {
    if (isFlipped) {
      gsap.to(cardRef.current, {
        rotateY: 0,
        duration: 0.7,
        ease: 'power3.inOut',
      })
    } else {
      gsap.to(cardRef.current, {
        rotateY: 180,
        duration: 0.7,
        ease: 'power3.inOut',
      })
    }
    onToggle()
  }

  return (
    <div className="group relative h-[420px] md:h-[480px] w-full cursor-pointer" onClick={handleFlip}>
      <div
        ref={cardRef}
        className="relative h-full w-full preserve-3d"
      >
        <div className="absolute inset-0 h-full w-full rounded-[32px] border-2 border-charcoal bg-rust p-6 md:p-8 flex flex-col backface-hidden text-cream">
          <div className="flex items-start justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream/10 border-2 border-cream/30">
              <service.icon className="h-7 w-7 text-cream" />
            </div>
            <button className="flex items-center gap-1.5 rounded-full border-2 border-cream/40 bg-cream/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cream transition-all hover:bg-cream hover:text-rust">
              {t('services.turnCard')}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <h3 className="mt-6 text-2xl md:text-3xl font-bold text-cream">{serviceData.title}</h3>
          <p className="mt-3 text-sm text-cream/80 leading-relaxed">{serviceData.description}</p>

          <div className="mt-auto pt-6 flex flex-wrap gap-2">
            {serviceData.frontTagline.split(' • ').map((tag) => (
              <span
                key={tag}
                className="rounded-full border-2 border-cream/30 bg-cream/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cream"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className="absolute inset-0 h-full w-full rounded-[32px] border-2 border-charcoal bg-cream p-6 md:p-8 flex flex-col backface-hidden text-charcoal"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <div className="flex items-start justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rust/10 border-2 border-rust/30">
              <service.icon className="h-7 w-7 text-rust" />
            </div>
            <button className="flex items-center gap-1.5 rounded-full border-2 border-charcoal bg-charcoal px-4 py-2 text-xs font-bold uppercase tracking-wider text-cream transition-all hover:bg-rust hover:border-rust">
              <ArrowRight className="h-4 w-4 rotate-180" />
              {t('services.turnBack')}
            </button>
          </div>

          <h3 className="mt-6 text-2xl md:text-3xl font-bold text-charcoal">{serviceData.title}</h3>

          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-charcoal/60 mb-2">{t('services.techStack')}</p>
            <div className="flex flex-wrap gap-2">
              {service.frontTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border-2 border-charcoal bg-cream px-3 py-1 text-xs font-bold uppercase tracking-wider text-charcoal"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-4">
            <p className="text-sm text-charcoal/70 leading-relaxed">{backValue}</p>
          </div>

          <div className="mt-4 flex items-center gap-1.5 text-sm font-bold text-rust">
            <Check className="h-4 w-4" />
            <span>{ready}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ServicesSection() {
  const { t } = useTranslation()
  const [flipped, setFlipped] = useState({})

  const toggle = (id) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="services" className="py-20 md:py-32 px-6 bg-cream">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-5xl md:text-7xl text-charcoal tracking-wide">
            {t('services.title')}
          </h2>
          <p className="mt-4 text-lg text-charcoal/70">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <FlipCard
              key={service.id}
              service={service}
              isFlipped={flipped[service.id] || false}
              onToggle={() => toggle(service.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
