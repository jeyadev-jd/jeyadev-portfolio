import Link from 'next/link'
import Image from 'next/image'
import profile from '@/data/profile.json'
import styles from '@/styles/site/SiteFooter.module.css'

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <Image src="/brand/jd-logo.png" alt="JD monogram logo" width={44} height={44} />
          <p className={styles.line}>{profile.name.full} · {profile.roles.detailed} · {profile.location.based}</p>
        </div>
        <nav aria-label="Footer" className={styles.links}>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/writing">Articles</Link>
          <Link href="/videos">Videos</Link>
          <Link href="/hire">Hire</Link>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          {profile.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="me noopener noreferrer">{s.label}</a>)}
        </nav>
      </div>
      <p className={styles.copy}>© {new Date().getFullYear()} {profile.name.full}</p>
    </footer>
  )
}
