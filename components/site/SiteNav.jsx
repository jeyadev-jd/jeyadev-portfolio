import Link from 'next/link'
import Image from 'next/image'
import profile from '@/data/profile.json'
import styles from '@/styles/site/SiteNav.module.css'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/writing', label: 'Articles' },
  { href: '/videos', label: 'Videos' },
  { href: '/#contact', label: 'Contact' },
]

export default function SiteNav() {
  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={`${profile.name.full} home`}>
          <Image src="/brand/jd-logo.png" alt="JD monogram logo" width={36} height={36} priority />
          <span>{profile.name.full}</span>
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          {links.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
        </nav>
        <Link href="/hire" className={styles.cta}>Hire me</Link>
      </div>
      <nav aria-label="Mobile" className={styles.mobile}>
        {links.slice(1).map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
      </nav>
    </header>
  )
}
