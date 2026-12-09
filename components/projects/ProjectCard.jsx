import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { BrandIcon, hasIcon } from '@/components/site/Icons'
import styles from '@/styles/projects/Projects.module.css'

// One project tile. `metric` is the headline number, if the project has one.
export default function ProjectCard({ p, metric, size = 'normal', priority = false, compact = false }) {
  const icons = p.tech.filter(hasIcon).slice(0, 4)
  const rest = p.tech.length - icons.length
  return (
    <Link href={`/projects/${p.slug}`} className={styles.card} data-size={size} data-compact={compact || undefined}>
      <div className={styles.media}>
        <Image
          src={p.image}
          alt={`${p.title}: ${p.subtitle}`}
          fill
          priority={priority}
          sizes={size === 'wide' ? '(max-width: 1000px) 100vw, 780px' : compact ? '(max-width: 640px) 110px, (max-width: 1000px) 50vw, 400px' : '(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 400px'}
        />
        {metric && (
          <span className={styles.metric}>
            <strong>{metric.value}</strong> {metric.label}
          </span>
        )}
        <span className={styles.go} aria-hidden="true"><ArrowUpRight size={18} /></span>
      </div>
      <div className={styles.body}>
        <span className={styles.type}>{p.type}</span>
        <h3>{p.title}</h3>
        <p>{p.subtitle}</p>
        <div className={styles.stack} aria-label={`Built with ${p.tech.join(', ')}`}>
          {icons.map((t) => <span key={t} className={styles.icon} title={t}><BrandIcon name={t} size={15} /></span>)}
          {rest > 0 && <span className={styles.more}>+{rest}</span>}
        </div>
      </div>
    </Link>
  )
}
