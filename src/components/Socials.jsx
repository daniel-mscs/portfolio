import { FaEnvelope, FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { WHATSAPP } from '../data/profile'

const LINKS = [
  { label: 'WhatsApp', icon: FaWhatsapp, href: WHATSAPP },
  { label: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/daniel-mscs/' },
  { label: 'GitHub', icon: FaGithub, href: 'https://github.com/daniel-mscs' },
  { label: 'E-mail', icon: FaEnvelope, href: 'mailto:daniel.mth1996@gmail.com' },
]

export default function Socials() {
  return (
    <div className="socials">
      {LINKS.map(({ label, icon: Icon, href }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}
