import Link from 'next/link'
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import profile from '@/data/profile.json'
import Logo from '@/components/site/Logo'
import { BrandIcon } from '@/components/site/Icons'
import styles from '@/styles/site/SiteFooter.module.css'

const cols = [
  { title: 'Explore', links: [['/', 'Home'], ['/about', 'About'], ['/projects', 'Projects'], ['/hire', 'Hire me']] },
  { title: 'Read & watch', links: [['/writing', 'Articles'], ['/blog', 'Blog'], ['/videos', 'Videos'], ['/linkedin', 'LinkedIn posts']] },
]

// "https://github.com/jeyadev-jd" -> "@jeyadev-jd"
const handle = (href) => `@${href.replace(/\/$/, '').split('/').pop().replace(/^@/, '')}`

const ticker = ['Available for work', 'AI / ML engineering', 'Full-stack products', 'RAG systems', 'Computer vision', 'Based in Chennai']

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1].map((k) => ticker.map((t) => <span key={`${k}-${t}`}>{t}<i>✦</i></span>))}
        </div>
      </div>

      <div className={styles.cta}>
        <p className={styles.kicker}><span className={styles.dot} aria-hidden="true" /> Have an idea? I reply within a day.</p>
        <a href={`mailto:${profile.email}`} className={styles.big}>
          Let&apos;s talk <span aria-hidden="true"><ArrowUpRight size={44} strokeWidth={1.6} /></span>
        </a>
      </div>

      <div className={styles.grid}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brand}>
            <Logo size={52} title="JD monogram logo" />
            <span>{profile.name.full}<small>{profile.roles.short}</small></span>
          </Link>
          <p className={styles.row}><MapPin size={16} aria-hidden="true" /> {profile.location.based}</p>
          <p className={styles.row}><Mail size={16} aria-hidden="true" /> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        </div>

        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title} className={styles.col}>
            <h2>{c.title}</h2>
            {c.links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
        ))}

        <div className={styles.elsewhere}>
          <h2>Elsewhere</h2>
          <ul className={styles.socials}>
            {profile.socials.map((s, i) => (
              <li key={s.label} style={{ '--i': i }}>
                <a href={s.href} target="_blank" rel="me noopener noreferrer" className={styles.social} data-brand={s.label.toLowerCase()}>
                  <span className={styles.socialIcon}><BrandIcon name={s.label} size={20} colored={false} /></span>
                  <span className={styles.socialText}><strong>{s.label}</strong><small>{handle(s.href)}</small></span>
                  <ArrowUpRight size={18} aria-hidden="true" className={styles.socialGo} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.wordmark} aria-hidden="true">
        <span>{profile.name.first}</span>
      </div>

      <div className={styles.base}>
        <span>© {new Date().getFullYear()} {profile.name.full}.</span>
        <a href="#main" className={styles.top}><ArrowUp size={16} aria-hidden="true" /> Back to top</a>
      </div>
    </footer>
  )
}
