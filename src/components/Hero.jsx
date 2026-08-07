import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useTranslation } from '../contexts/LanguageContext'

const ROLES = [
  'Web Developer',
  'AI Creator',
  'App Architect',
]

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/markonahlegends-create',
    icon: GitHubIcon,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/fadil-sob/',
    icon: LinkedInIcon,
  },
  {
    label: 'Threads',
    href: 'https://www.threads.com/@nofiatiayu2026',
    icon: ThreadsIcon,
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@nofiati.ayu',
    icon: TikTokIcon,
  },
]

function GitHubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.16 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  )
}

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function ThreadsIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.03 2.25c-5.522 0-10 3.582-10 8.012 0 2.615 1.393 4.938 3.555 6.478V22.5l3.317-1.791c1.078.299 2.248.464 3.505.464 5.522 0 10-3.582 10-8.012s-4.478-8.012-10-8.012zm6.89 6.418c-.475 1.933-2.418 3.654-4.974 4.14-1.35.259-2.652.184-3.853-.124a7.027 7.027 0 01-1.27-.485c-.225.963-.494 1.867-.832 2.692a.625.625 0 01-1.188-.368c.452-1.122.846-2.307 1.16-3.543a8.876 8.876 0 01-.601-3.12c0-3.565 2.912-6.447 6.502-6.447 3.59 0 6.503 2.882 6.503 6.447 0 .327-.034.648-.074.963 1.527 1.037 2.527 2.695 2.527 4.492 0 1.796-1.001 3.371-2.5 4.237l.007-.007c.107-.054.22-.1.338-.137.106-.033.218-.051.332-.051.27 0 .53.08.75.227a.622.622 0 01.21.78.62.62 0 01-.777.264c-.178-.127-.4-.176-.617-.129-.231.049-.437.178-.581.359-.29.365-.43.827-.385 1.306.06.63.364 1.208.867 1.64a.625.625 0 01-.111 1.015.622.622 0 01-.845-.13c-.66-.557-1.094-1.358-1.22-2.253-.147-1.052.04-2.068.535-2.97.275-.499.652-.924 1.1-1.246.538-.382 1.163-.603 1.815-.64.142-.008.284-.012.425-.012.24 0 .479.014.715.042.268.032.529.089.782.168.257.08.502.185.733.313.076.04.149.084.219.131a.625.625 0 01.25.742.623.623 0 01-.526.387c-.175.036-.355.055-.535.055a7.237 7.237 0 01-2.76-.53z" />
    </svg>
  )
}

function TikTokIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  )
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const orbitRef = useRef(null)
  const { t } = useTranslation()

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    gsap.fromTo(
      '.hero-role',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )
  }, [roleIndex])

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
          <h2 className="font-serif italic text-3xl md:text-5xl lg:text-6xl text-[#1A1A1A] font-serif leading-tight">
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
                {SOCIALS.map((social, i) => {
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
          <h2 className="font-serif italic text-3xl md:text-5xl lg:text-6xl text-[#1A1A1A] font-serif leading-tight">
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
