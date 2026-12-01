import { GitHubIcon, LinkedInIcon, ThreadsIcon, TikTokIcon } from '../components/icons'

export const SOCIALS = [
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

// Display formats as shown on the site
export const WHATSAPP_NUMBER_DISPLAY = '0819-2715-7103'

// wa.me links require the international format without leading 0 / + / spaces
export const WHATSAPP_WA_ME = '6281927157103'

export function whatsappUrl(message = 'Halo Fadil Labs, saya tertarik dengan layanan Anda.') {
  return `https://wa.me/${WHATSAPP_WA_ME}?text=${encodeURIComponent(message)}`
}
