import { withSeo } from '@/lib/seo'
import Link from 'next/link'
import { SITE_URL } from '@/lib/siteConfig'
import profile from '@/data/profile.json'
import { articles } from '@/lib/articles'
import PageShell, { JsonLd, breadcrumbSchema } from '@/components/pages/PageShell'
import PageHero, { SectionHead } from '@/components/media/PageHero'
import { ArticleCard } from '@/components/media/Cards'
import { readTime } from '@/lib/format'
import { PenLine } from 'lucide-react'
import styles from '@/styles/pages/Media.module.css'

const fullName = profile.name.full
const title = 'Writing: AI, RAG, NLP and Machine Learning Projects'
const description = `Technical write-ups by ${fullName}, an AI engineer in ${profile.location.based}: offline RAG, scam SMS detection, air quality forecasting and more, with numbers from the source repositories.`

export const metadata = withSeo('/writing', {
  title,
  description,
  alternates: { canonical: '/writing' },
  openGraph: {
    type: 'website',
    url: '/writing',
    siteName: fullName,
    title: `${title} | ${fullName}`,
    description,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: `Writing by ${fullName}` }],
  },
})

const byDate = [...articles].sort((a, b) => b.date.localeCompare(a.date))
const latest = byDate[0]
const rest = byDate.slice(1)

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Writing', href: '/writing' },
]

export default function WritingPage() {
  return (
    <PageShell breadcrumbs={crumbs}>
      <JsonLd data={breadcrumbSchema(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: title,
          url: `${SITE_URL}/writing`,
          author: { '@id': `${SITE_URL}/#person` },
          blogPost: articles.map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: `${SITE_URL}/writing/${a.slug}` })),
        }}
      />
      <PageHero
        eyebrow="Articles"
        icon={<PenLine aria-hidden="true" />}
        kicker="AI and machine learning articles by Jeyadev R"
        title="Notes from the build"
        lead="How my projects work, what I measured, and what I would do differently. Every number comes from the source repository."
        actions={[
          { href: `/writing/${latest.slug}`, label: 'Read the latest', primary: true },
          { href: '/blog', label: 'Blog hub' },
        ]}
        stats={[
          { value: articles.length, label: 'Articles' },
          { value: `${articles.reduce((n, a) => n + readTime(a), 0)} min`, label: 'Total reading' },
          { value: new Set(articles.flatMap((a) => a.tags)).size, label: 'Topics' },
        ]}
        visual={
          <div className={styles.stackCard}>
            {articles.slice(0, 5).map((a, i) => (
              <Link key={a.slug} href={`/writing/${a.slug}`} className={styles.stackRow} style={{ '--i': i }}>
                <span>{String(i + 1).padStart(2, '0')}</span><strong>{a.title}</strong><small>{readTime(a)} min</small>
              </Link>
            ))}
          </div>
        }
      />

      <div className={styles.featured}>
        <ArticleCard a={latest} featured headingLevel={2} />
      </div>

      <section>
        <SectionHead n={1} label="All articles" title="RAG, NLP, forecasting and full-stack" />
        <ul className={styles.grid}>
          {rest.map((a) => <li key={a.slug}><ArticleCard a={a} /></li>)}
        </ul>
      </section>
    </PageShell>
  )
}
