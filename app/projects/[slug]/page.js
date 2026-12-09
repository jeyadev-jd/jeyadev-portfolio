import { withSeo } from '@/lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE_URL } from '@/lib/siteConfig'
import profile from '@/data/profile.json'
import { projects, getProject, category, snippet, isGithub } from '@/lib/projects'
import { extras } from '@/lib/projectExtras'
import { getArticle } from '@/lib/articles'
import { videos as allVideos } from '@/lib/videos'
import PageShell, { JsonLd, breadcrumbSchema } from '@/components/pages/PageShell'
import styles from '@/styles/pages/Content.module.css'
import d from '@/styles/projects/Detail.module.css'
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, Globe, Target, Trophy, Workflow } from 'lucide-react'
import { BrandIcon, hasIcon } from '@/components/site/Icons'
import ProjectCard from '@/components/projects/ProjectCard'
import { getImpact } from '@/lib/projectImpact'

const fullName = profile.name.full

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return {}
  const title = `${p.title}: ${p.subtitle}`
  const description = snippet(p.desc)
  return withSeo(`/projects/${p.slug}`, {
    title,
    description,
    keywords: [p.title, ...p.tech, category(p.type), fullName],
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      type: 'article',
      url: `/projects/${p.slug}`,
      siteName: fullName,
      title: `${title} | ${fullName}`,
      description,
      images: [{ url: p.image, alt: `${p.title} screenshot` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${fullName}`,
      description,
      images: [p.image],
    },
  })
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: p.title, href: `/projects/${p.slug}` },
  ]
  const github = isGithub(p.link)
  const extra = extras[p.slug] ?? {}
  const relatedArticles = (extra.articles ?? []).map(getArticle).filter(Boolean)
  const relatedVideos = (extra.videos ?? []).map((id) => allVideos.find((v) => v.id === id)).filter(Boolean)
  const metrics = getImpact(p.slug)
  const idx = projects.findIndex((o) => o.id === p.id)
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const related = projects
    .filter((o) => o.id !== p.id && category(o.type) === category(p.type))
    .slice(0, 3)

  return (
    <PageShell breadcrumbs={crumbs}>
      <JsonLd data={breadcrumbSchema(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': github ? 'SoftwareSourceCode' : 'CreativeWork',
          name: p.title,
          alternativeHeadline: p.subtitle,
          description: p.desc,
          url: `${SITE_URL}/projects/${p.slug}`,
          image: `${SITE_URL}${p.image}`,
          genre: p.type,
          keywords: p.tech.join(', '),
          ...(github
            ? { codeRepository: p.link, programmingLanguage: p.tech }
            : { sameAs: p.link }),
          author: { '@id': `${SITE_URL}/#person`, '@type': 'Person', name: fullName, url: SITE_URL },
        }}
      />

      <article className={d.article}>
        <header className={d.top}>
          <div className={d.intro}>
            <p className={d.chip}>{p.type}</p>
            <h1 className={d.title}>{p.title}</h1>
            <p className={d.sub}>{p.subtitle}</p>
            <p className={d.desc}>{p.desc}</p>
            <div className={d.actions}>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className={d.btn}>
                {github ? <BrandIcon name="GitHub" size={17} colored={false} /> : <Globe size={17} aria-hidden="true" />}
                {github ? 'View source' : 'Visit live site'}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link href="/projects" className={d.btnGhost}><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
            </div>
          </div>
          <dl className={d.side}>
            <div><dt>Category</dt><dd>{p.type}</dd></div>
            <div><dt>Built by</dt><dd><Link href="/about">{fullName}</Link></dd></div>
            <div><dt>{github ? 'Repository' : 'Live at'}</dt><dd><a href={p.link} target="_blank" rel="noopener noreferrer">{p.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a></dd></div>
            <div>
              <dt>Stack</dt>
              <dd className={d.sideStack}>
                {p.tech.map((t) => <span key={t}>{hasIcon(t) && <BrandIcon name={t} size={14} />}{t}</span>)}
              </dd>
            </div>
          </dl>
        </header>

        <figure className={d.frame}>
          <div className={d.chrome} aria-hidden="true"><i /><i /><i /><span>{p.link.replace(/^https?:\/\//, '')}</span></div>
          <div className={d.shot}>
            <Image src={p.image} alt={`${p.title}: ${p.subtitle}`} fill priority sizes="(min-width: 1240px) 1180px, 100vw" />
          </div>
        </figure>

        {metrics.length > 0 && (
          <section className={d.impact} aria-labelledby="impact">
            <h2 id="impact" className={d.impactTitle}>Impact</h2>
            <ul>
              {metrics.map((m) => (
                <li key={m.label}><strong>{m.value}</strong><span>{m.label}</span></li>
              ))}
            </ul>
          </section>
        )}

        {extra.problem && (
          <section className={d.story} aria-label="Case study">
            {[
              ['The problem', extra.problem, Target],
              ['How it works', extra.approach, Workflow],
              ['The result', extra.results, Trophy],
            ].map(([h, text, Icon], i) => (
              <div key={h} className={d.step}>
                <div className={d.stepHead}>
                  <span className={d.stepNo}>0{i + 1}</span>
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                  <h2>{h}</h2>
                </div>
                <p>{text}</p>
              </div>
            ))}
          </section>
        )}

        {(relatedArticles.length > 0 || relatedVideos.length > 0) && (
          <section aria-labelledby="related">
            <h2 id="related" className={styles.h2}>Read and watch</h2>
            <ul className={d.related}>
              {relatedArticles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/writing/${a.slug}`}><FileText size={20} aria-hidden="true" /><span><small>Article</small>{a.title}</span><ArrowUpRight size={18} aria-hidden="true" /></Link>
                </li>
              ))}
              {relatedVideos.map((v) => (
                <li key={v.id}>
                  <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer"><BrandIcon name="YouTube" size={20} /><span><small>Video</small>{v.title}</span><ArrowUpRight size={18} aria-hidden="true" /></a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      <nav className={d.pager} aria-label="More projects">
        <Link href={`/projects/${prev.slug}`} className={d.pagerLink}>
          <small><ArrowLeft size={14} aria-hidden="true" /> Previous</small>
          <strong>{prev.title}</strong>
        </Link>
        <Link href={`/projects/${next.slug}`} className={`${d.pagerLink} ${d.pagerNext}`}>
          <small>Next <ArrowRight size={14} aria-hidden="true" /></small>
          <strong>{next.title}</strong>
        </Link>
      </nav>

      {related.length > 0 && (
        <section aria-labelledby="more-cat">
          <h2 id="more-cat" className={styles.h2}>More {category(p.type)} projects</h2>
          <ul className={d.moreGrid}>
            {related.map((o) => (
              <li key={o.id}><ProjectCard p={o} metric={getImpact(o.slug)[0]} compact /></li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  )
}
