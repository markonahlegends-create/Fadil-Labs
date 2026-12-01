import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useTranslation } from '../contexts/LanguageContext'
import { SOCIALS } from '../data/socials'

export default function Hero() {
  const orbitRef = useRef(null)
  const { t } = useTranslation()

  useEffect(() => {
    const ctx = gsap.context(() => {
      const orbit = orbitRef.current
      if (!orbit) return

      const icons = orbit.querySelectorAll('.social-icon')
      if (!icons.length) return

      const isMobile = window.innerWidth < 768
      const radius = isMobile ? 115 : 160
      const duration = isMobile ? 18 : 24

      const baseAngles = Array.from(icons).map((_, i) => (i / icons.length) * Math.PI * 2)

      icons.forEach((icon, i) => {
        gsap.set(icon, {
          left: '50%',
          top: '50%',
          xPercent: -50,
          yPercent: -50,
          x: Math.cos(baseAngles[i]) * radius,
          y: Math.sin(baseAngles[i]) * radius,
          zIndex: 10,
        })
      })

      const state = { angle: 0 }
      const tween = gsap.to(state, {
        angle: Math.PI * 2,
        duration,
        ease: 'none',
        repeat: -1,
        onUpdate: () => {
          icons.forEach((icon, i) => {
            const angle = baseAngles[i] + state.angle
            gsap.set(icon, {
              x: Math.cos(angle) * radius,
              y: Math.sin(angle) * radius,
            })
          })
        },
      })

      const pause = () => tween.pause()
      const resume = () => tween.resume()

      orbit.addEventListener('mouseenter', pause)
      orbit.addEventListener('mouseleave', resume)
      icons.forEach((icon) => {
        icon.addEventListener('mouseenter', pause)
        icon.addEventListener('mouseleave', resume)
      })

      return () => {
        orbit.removeEventListener('mouseenter', pause)
        orbit.removeEventListener('mouseleave', resume)
        icons.forEach((icon) => {
          icon.removeEventListener('mouseenter', pause)
          icon.removeEventListener('mouseleave', resume)
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="relative w-full overflow-hidden px-4 py-12 lg:py-20 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <h2 className="font-serif italic text-3xl md:text-5xl lg:text-6xl text-[#1A1A1A] leading-tight">
            {t('hero.leftTitle')}
          </h2>
          <p className="text-sm md:text-base text-zinc-700 max-w-sm mt-3 mx-auto lg:mx-0">
            {t('hero.leftDesc')}
          </p>
          <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-3">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full border-2 border-black bg-[#FEF08A] text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:rotate-0 -rotate-6 transition-transform cursor-pointer">
              {t('hero.badges.left.pagespeed')}
            </span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full border-2 border-black bg-[#A5F3FC] text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:rotate-0 rotate-3 transition-transform cursor-pointer">
              {t('hero.badges.left.experience')}
            </span>
          </div>
        </div>

        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 flex items-center justify-center">
            <div className="relative w-full h-full">
              <div
                ref={orbitRef}
                className="absolute inset-0"
                style={{ zIndex: 20 }}
              >
                {SOCIALS.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="social-icon pointer-events-auto absolute flex h-10 w-10 items-center justify-center rounded-full border-2 border-charcoal bg-cream text-charcoal shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] transition-colors hover:bg-rust hover:text-cream"
                      style={{ left: '50%', top: '50%', zIndex: 20 }}
                      aria-label={social.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
              <div className="absolute inset-0 rounded-full bg-rust/20 animate-[spin_12s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border-4 border-rust shadow-[0_0_40px_rgba(220,78,52,0.7)] animate-pulse" />
              <div className="absolute inset-10 rounded-full overflow-hidden border-2 border-rust shadow-[0_0_20px_rgba(220,78,52,0.5)]">
                <img
                  src="/profile.jpg"
                  alt="Fadil Labs"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="order-3 text-center lg:text-right">
          <h2 className="font-serif italic text-3xl md:text-5xl lg:text-6xl text-[#1A1A1A] leading-tight">
            {t('hero.rightTitle')}
          </h2>
          <p className="text-sm md:text-base text-zinc-700 max-w-sm mt-3 mx-auto lg:ml-auto">
            {t('hero.rightDesc')}
          </p>
          <div className="mt-6 flex flex-wrap justify-center lg:justify-end gap-3">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full border-2 border-black bg-[#FBCFE8] text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:rotate-0 rotate-6 transition-transform cursor-pointer">
              {t('hero.badges.right.prompt')}
            </span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full border-2 border-black bg-[#D9F99D] text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:rotate-0 -rotate-3 transition-transform cursor-pointer">
              {t('hero.badges.right.video')}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
