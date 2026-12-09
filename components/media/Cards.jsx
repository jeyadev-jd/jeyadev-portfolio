import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Clock } from 'lucide-react'
import { getProject } from '@/lib/projects'
import { postUrl } from '@/lib/linkedin'
import { fmtDate, readTime } from '@/lib/format'
import { YouTubeEmbed } from '@/components/pages/Embeds'
import styles from '@/styles/pages/Media.module.css'

export function ArticleCard({ a, featured = false, headingLevel = 3 }) {
  const project = a.project && getProject(a.project)
  const H = `h${headingLevel}`
  return (
    <Link href={`/writing/${a.slug}`} className={styles.article} data-featured={featured || undefined}>
      {project && (
        <div className={styles.articleImg}>
          <Image src={project.image} alt={`${project.title}: ${project.subtitle}, screenshot`} fill sizes={featured ? '(max-width: 900px) 100vw, 55vw' : '(max-width: 640px) 100vw, 33vw'} quality={75} />
          <span className={styles.articleProject}>{project.title}</span>
        </div>
      )}
      <div className={styles.articleBody}>
        <p className={styles.meta}>
          <span><CalendarDays size={14} aria-hidden="true" />{fmtDate(a.date)}</span>
          <span><Clock size={14} aria-hidden="true" />{readTime(a)} min read</span>
        </p>
        <H className={styles.articleTitle}>{a.title}</H>
        <p className={styles.articleDesc}>{featured ? a.description : a.subtitle}</p>
        <ul className={styles.tagRow}>{a.tags.slice(0, featured ? 4 : 3).map((t) => <li key={t}>{t}</li>)}</ul>
        <span className={styles.readLink}>Read article <ArrowRight size={16} aria-hidden="true" /></span>
      </div>
    </Link>
  )
}

export function VideoCard({ v, headingLevel = 3 }) {
  const project = v.project && getProject(v.project)
  const H = `h${headingLevel}`
  return (
    <article className={styles.video}>
      <div className={styles.videoMedia}>
        <YouTubeEmbed id={v.id} title={v.title} />
        <span className={styles.duration}><Clock size={12} aria-hidden="true" />{v.length}</span>
      </div>
      <div className={styles.videoBody}>
        <p className={styles.kind} data-kind={v.kind}>{v.kind === 'demo' ? 'Project demo' : 'Tutorial'}</p>
        <H className={styles.videoTitle}>
          <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer">{v.title}</a>
        </H>
        <p className={styles.videoDesc}>{v.about}</p>
        {project && (
          <Link href={`/projects/${project.slug}`} className={styles.chipLink}>
            Case study: {project.title} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  )
}

export function PostCard({ p, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  return (
    <a href={postUrl(p.urn)} target="_blank" rel="noopener noreferrer" className={styles.post}>
      <p className={styles.meta}><span><CalendarDays size={14} aria-hidden="true" />{fmtDate(p.date)}</span></p>
      <H className={styles.postTitle}>{p.title}</H>
      <p className={styles.postText}>{p.summary}</p>
      <span className={styles.readLink}>Open on LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></span>
    </a>
  )
}

export function CertCard({ c }) {
  return (
    <a href={postUrl(c.urn)} target="_blank" rel="noopener noreferrer" className={styles.cert}>
      <span className={styles.certIcon}><BadgeCheck size={20} aria-hidden="true" /></span>
      <span className={styles.certText}>
        <strong>{c.name}</strong>
        <small>{c.issuer} · {fmtDate(c.date)}</small>
      </span>
      <ArrowUpRight size={16} aria-hidden="true" className={styles.certGo} />
    </a>
  )
}
