import { Mail, Phone } from 'lucide-react'
import { useTranslation } from '../contexts/LanguageContext'
import { SOCIALS, WHATSAPP_NUMBER_DISPLAY, whatsappUrl } from '../data/socials'

export default function ContactSection() {
  const { t } = useTranslation()

  return (
    <section id="contact" className="py-20 md:py-32 px-6 border-t-2 border-charcoal">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-5xl md:text-7xl text-charcoal tracking-wide">
              {t('contact.title')}
            </h2>
            <p className="mt-4 text-lg text-charcoal/70 max-w-md">
              {t('contact.subtitle')}
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${t('contact.email')}`}
                className="flex items-center gap-3 text-base text-charcoal hover:text-rust transition-colors"
              >
                <Mail className="h-5 w-5" />
                {t('contact.email')}
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-base text-charcoal hover:text-rust transition-colors"
              >
                <Phone className="h-5 w-5" />
                {WHATSAPP_NUMBER_DISPLAY}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-3xl md:text-4xl text-charcoal tracking-wide mb-6">
              {t('contact.socialsTitle')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border-2 border-charcoal bg-cream px-5 py-4 transition-all hover:bg-rust hover:text-cream hover:border-rust group"
                >
                  <div className="flex items-center gap-3">
                    <social.icon className="h-5 w-5" />
                    <span className="text-sm font-bold uppercase tracking-wider">{social.label}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
