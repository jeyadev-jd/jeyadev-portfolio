import { withSeo } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE_URL } from '@/lib/siteConfig'
import profile from '@/data/profile.json'
import { articles, getArticle } from '@/lib/articles'
import { getProject } from '@/lib/projects'
import PageShell, { JsonLd, breadcrumbSchema } from '@/components/pages/PageShell'
import { videos } from '@/lib/videos'
import { posts } from '@/lib/linkedin'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Logo from '@/components/site/Logo'
import { BrandIcon } from '@/components/site/Icons'
import { SectionHead } from '@/components/media/PageHero'
import { ArticleCard, PostCard, VideoCard } from '@/components/media/Cards'
import { getImpact } from '@/lib/projectImpact'
import { getReferences } from '@/lib/references'
import { anchor, fmtDate, readTime } from '@/lib/format'
import styles from '@/styles/pages/Media.module.css'

const fullName = profile.name.full

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) return {}
  return withSeo(`/writing/${a.slug}`, {
    title: a.title,
    description: a.description,
    keywords: [...a.tags, fullName],
    alternates: { canonical: `/writing/${a.slug}` },
    openGraph: {
      type: 'article',
      url: `/writing/${a.slug}`,
      siteName: fullName,
      title: `${a.title} | ${fullName}`,
      description: a.description,
      publishedTime: a.date,
      authors: [fullName],
    },
  })
}

export default async function ArticlePage({ params }) {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) notFound()
  const project = getProject(a.project)
  const video = videos.find((v) => v.project === a.project)
  const post = project && posts.find((p) => p.title.toLowerCase().includes(project.title.toLowerCase()))
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3)
  const metrics = project ? getImpact(project.slug) : []
  const refs = getReferences(a.slug)

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Writing', href: '/writing' },
    { name: a.title, href: `/writing/${a.slug}` },
  ]

  return (
    <PageShell breadcrumbs={crumbs}>
      <JsonLd data={breadcrumbSchema(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: a.title,
          alternativeHeadline: a.subtitle,
          description: a.description,
          url: `${SITE_URL}/writing/${a.slug}`,
          mainEntityOfPage: `${SITE_URL}/writing/${a.slug}`,
          datePublished: a.date,
          dateModified: a.updated ?? a.date,
          keywords: a.tags.join(', '),
          image: `${SITE_URL}/opengraph-image.png`,
          author: { '@id': `${SITE_URL}/#person` },
          about: project ? { '@type': 'CreativeWork', name: project.title, url: `${SITE_URL}/projects/${project.slug}` } : undefined,
          isPartOf: { '@id': `${SITE_URL}/#website` },
          inLanguage: 'en',
          wordCount: readTime(a) * 220,
          citation: refs.map((r) => ({ '@type': 'CreativeWork', name: r.name, url: r.url })),
        }}
      />
      <div className={styles.progress} aria-hidden="true" />
      <article>
        <header className={styles.aHead}>
          <ul className={styles.tagRow}>{a.tags.slice(0, 4).map((t) => <li key={t}>{t}</li>)}</ul>
          <h1 className={styles.aTitle}>{a.title}</h1>
          <p className={styles.aSub}>{a.subtitle}</p>
          <div className={styles.byline}>
            <Logo size={38} title="" />
            <span>
              <strong><Link href="/about">{fullName}</Link></strong>
              <small>{fmtDate(a.date)} · {readTime(a)} min read</small>
            </span>
          </div>
        </header>

        {project && (
          <div className={styles.cover}>
            <Image src={project.image} alt={`${project.title}: ${project.subtitle}, screenshot`} fill priority sizes="(max-width: 1280px) 100vw, 1240px" quality={80} />
          </div>
        )}
        {metrics.length > 0 && (
          <dl className={styles.impact}>
            {metrics.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}
          </dl>
        )}

        <div className={styles.layout}>
          <nav className={styles.toc} aria-label="On this page">
            <p>On this page</p>
            {a.sections.map((s, i) => (
              <a key={s.h} href={`#${anchor(s.h)}`}><span>{String(i + 1).padStart(2, '0')}</span>{s.h}</a>
            ))}
            {a.faq && <a href="#faq"><span>?</span>Questions people ask</a>}
            {refs.length > 0 && <a href="#sources"><span>↗</span>Sources</a>}
          </nav>

          <div className={styles.body}>
            {a.sections.map((s, i) => (
              <section key={s.h} id={anchor(s.h)}>
                <h2><span>{String(i + 1).padStart(2, '0')}</span>{s.h}</h2>
                {(s.p || []).map((t, j) => <p key={j}>{t}</p>)}
                {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
                {s.after && <p>{s.after}</p>}
              </section>
            ))}

            {a.faq && (
              <section id="faq">
                <h2><span>?</span>Questions people ask</h2>
                <JsonLd data={{
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  mainEntity: a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
                }} />
                <div className={styles.faq}>
                  {a.faq.map((f, i) => (
                    <details key={f.q} open={i === 0}>
                      <summary>{f.q}</summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {refs.length > 0 && (
              <section id="sources">
                <h2><span>↗</span>Sources and further reading</h2>
                <ol className={styles.refs}>
                  {refs.map((r) => (
                    <li key={r.url}><a href={r.url} target="_blank" rel="noopener">{r.name}</a></li>
                  ))}
                </ol>
              </section>
            )}

            {project && (
              <div className={styles.cta}>
                <div>
                  <p>The project behind this article</p>
                  <h2>{project.title}</h2>
                </div>
                <div className={styles.heroActions}>
                  <Link href={`/projects/${project.slug}`} className={styles.btn}>Case study <ArrowRight size={16} aria-hidden="true" /></Link>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
                    <BrandIcon name="GitHub" size={16} colored={false} /> Source <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            {(video || post) && (
              <div className={styles.aside}>
                <h2>Also on video and LinkedIn</h2>
                {video && (
                  <JsonLd data={{
                    '@context': 'https://schema.org',
                    '@type': 'VideoObject',
                    name: video.title,
                    description: video.about,
                    thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
                    embedUrl: `https://www.youtube.com/embed/${video.id}`,
                    url: `https://www.youtube.com/watch?v=${video.id}`,
                  }} />
                )}
                <ul className={styles.grid2}>
                  {video && <li><VideoCard v={video} /></li>}
                  {post && <li><PostCard p={post} /></li>}
                </ul>
              </div>
            )}
          </div>
        </div>
      </article>

      <section>
        <SectionHead n={1} label="Keep reading" title="More articles">
          <Link href="/writing" className={styles.seeAll}>All articles <ArrowRight size={16} aria-hidden="true" /></Link>
        </SectionHead>
        <ul className={styles.grid}>
          {more.map((x) => <li key={x.slug}><ArticleCard a={x} /></li>)}
        </ul>
      </section>
    </PageShell>
  )
}
