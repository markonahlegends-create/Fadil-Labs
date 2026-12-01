import { Mail, Phone, BadgeCheck } from 'lucide-react'
import TranslateButton from './TranslateButton'
import { useTranslation } from '../contexts/LanguageContext'
import { SOCIALS, WHATSAPP_NUMBER_DISPLAY, whatsappUrl } from '../data/socials'

export default function Navbar() {
  const { t } = useTranslation()

  return (
    <header className="border-b-2 border-charcoal bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <a href="#" className="font-display text-xl sm:text-2xl tracking-wide text-charcoal">
            FADIL
          </a>
          <span className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-charcoal/70">
            <Mail className="h-3.5 w-3.5" />
            fadilbinmadisa@gmail.com
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium text-charcoal">
          <a href="#about" className="hover:text-rust transition-colors">{t('nav.about')}</a>
          <a href="#archive" className="hover:text-rust transition-colors">{t('nav.archive')}</a>
          <a href="#services" className="hover:text-rust transition-colors">{t('nav.services')}</a>
          <a href="#contact" className="hover:text-rust transition-colors">{t('nav.contact')}</a>
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden md:flex items-center gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-charcoal hover:text-rust transition-colors"
                aria-label={social.label}
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-charcoal hover:text-rust transition-colors"
              aria-label="WhatsApp"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden lg:inline">{WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
            <TranslateButton />
          </div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-charcoal">
            <BadgeCheck className="h-4 w-4 text-rust" />
            <span className="hidden sm:inline">{t('nav.available')}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
