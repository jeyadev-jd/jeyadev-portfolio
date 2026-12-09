import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import styles from '@/styles/pages/Media.module.css'

// Opening card for inner pages: label, title, lead, numbers, buttons, and an
// optional visual on the right.
export default function PageHero({ eyebrow, icon, kicker, title, lead, stats = [], actions = [], visual, dark = false }) {
  return (
    <header className={styles.hero} data-dark={dark || undefined}>
      <div className={styles.heroText}>
        <p className={styles.heroEyebrow}>{icon}<span>{eyebrow}</span></p>
        <h1 className={styles.heroTitle}>{kicker && <span className="h1-kicker">{kicker}</span>}{title}</h1>
        {lead && <p className={styles.heroLead}>{lead}</p>}
        {actions.length > 0 && (
          <div className={styles.heroActions}>
            {actions.map((a) => {
              const cls = a.primary ? styles.btn : styles.btnGhost
              const body = <>{a.icon}{a.label}{a.external && <ArrowUpRight size={16} aria-hidden="true" />}</>
              return a.external
                ? <a key={a.label} href={a.href} target="_blank" rel="me noopener noreferrer" className={cls}>{body}</a>
                : <Link key={a.label} href={a.href} className={cls}>{body}</Link>
            })}
          </div>
        )}
        {stats.length > 0 && (
          <dl className={styles.heroStats}>
            {stats.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
            ))}
          </dl>
        )}
      </div>
      {visual && <div className={styles.heroVisual}>{visual}</div>}
    </header>
  )
}

export function SectionHead({ n, label, title, children }) {
  return (
    <div className={styles.head}>
      <div>
        <p className={styles.headLabel}><span>{String(n).padStart(2, '0')}</span>{label}</p>
        <h2 className={styles.headTitle}>{title}</h2>
      </div>
      {children}
    </div>
  )
}
