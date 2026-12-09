import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import profile from '@/data/profile.json'
import { BrandIcon } from '@/components/site/Icons'
import styles from '@/styles/site/SiteFooter.module.css'

const cols = [
  { title: 'Explore', links: [['/', 'Home'], ['/about', 'About'], ['/projects', 'Projects'], ['/hire', 'Hire me']] },
  { title: 'Read & watch', links: [['/writing', 'Articles'], ['/blog', 'Blog'], ['/videos', 'Videos'], ['/linkedin', 'LinkedIn posts']] },
]

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.cta}>
        <p className={styles.kicker}>Have an idea?</p>
        <a href={`mailto:${profile.email}`} className={styles.big}>
          Let&apos;s talk <span aria-hidden="true"><ArrowUpRight size={44} strokeWidth={1.6} /></span>
        </a>
      </div>

      <div className={styles.grid}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brand}>
            <Image src="/brand/jd-logo.png" alt="JD monogram logo" width={52} height={52} />
            <span>{profile.name.full}</span>
          </Link>
          <p>{profile.roles.detailed}</p>
          <p className={styles.row}><MapPin size={16} aria-hidden="true" /> {profile.location.based}</p>
          <p className={styles.row}><Mail size={16} aria-hidden="true" /> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title} className={styles.col}>
            <h2>{c.title}</h2>
            {c.links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        ))}
        <div className={styles.col}>
          <h2>Elsewhere</h2>
          <div className={styles.socials}>
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="me noopener noreferrer" aria-label={s.label} className={styles.social}>
                <BrandIcon name={s.label} size={18} colored={false} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.base}>
        <span>© {new Date().getFullYear()} {profile.name.full}. Built with Next.js, hosted on Cloudflare.</span>
        <a href="#main">Back to top ↑</a>
      </div>
    </footer>
  )
}
