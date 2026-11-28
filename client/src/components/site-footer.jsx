import { Link } from 'react-router-dom'
import { Logo } from '@/components/logo'

const footerLinks = [
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
]

function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
      <Logo />

      <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {footerLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <p className="text-sm text-muted-foreground">
        © 2026 Workly. All rights reserved.
      </p>
    </footer>
  )
}

export default SiteFooter
