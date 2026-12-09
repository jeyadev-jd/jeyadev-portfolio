import { withSeo } from '@/lib/seo'
import Link from 'next/link'
import { SITE_URL } from '@/lib/siteConfig'
import profile from '@/data/profile.json'
import { articles } from '@/lib/articles'
import { posts, postUrl, PROFILE_URL } from '@/lib/linkedin'
import { videos } from '@/lib/videos'
import PageShell, { JsonLd, breadcrumbSchema } from '@/components/pages/PageShell'
import PageHero, { SectionHead } from '@/components/media/PageHero'
import { ArticleCard, PostCard, VideoCard } from '@/components/media/Cards'
import { fmtDate } from '@/lib/format'
import { ArrowRight, Newspaper } from 'lucide-react'
import styles from '@/styles/pages/Media.module.css'

const fullName = profile.name.full
const title = 'Blog: AI Engineering Articles, LinkedIn Posts and Project Videos'
const description = `The blog of ${fullName}, an AI engineer and full-stack developer in ${profile.location.based}: technical articles on RAG, NLP and machine learning, LinkedIn updates on launches and hackathons, and YouTube project demos.`

export const metadata = withSeo('/blog', {
  title,
  description,
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    url: '/blog',
    siteName: fullName,
    title: `${title} | ${fullName}`,
    description,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: `Blog by ${fullName}` }],
  },
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
]

const latestArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date))
const latestPosts = posts.slice(0, 6)
const latestVideos = videos.slice(0, 3)

export default function BlogPage() {
  return (
    <PageShell breadcrumbs={crumbs}>
      <JsonLd data={breadcrumbSchema(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: title,
          description,
          url: `${SITE_URL}/blog`,
          author: { '@id': `${SITE_URL}/#person` },
          blogPost: articles.map((a) => ({
            '@type': 'BlogPosting',
            headline: a.title,
            description: a.description,
            datePublished: a.date,
            url: `${SITE_URL}/writing/${a.slug}`,
            author: { '@id': `${SITE_URL}/#person` },
          })),
          hasPart: [
            ...latestPosts.map((p) => ({
              '@type': 'SocialMediaPosting',
              headline: p.title,
              text: p.summary,
              datePublished: p.date,
              url: postUrl(p.urn),
              author: { '@id': `${SITE_URL}/#person` },
            })),
            ...latestVideos.map((v) => ({
              '@type': 'VideoObject',
              name: v.title,
              description: v.about,
              thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
              embedUrl: `https://www.youtube.com/embed/${v.id}`,
              url: `https://www.youtube.com/watch?v=${v.id}`,
            })),
          ],
        }}
      />

      <PageHero
        dark
        eyebrow="Blog"
        icon={<Newspaper aria-hidden="true" />}
        kicker="Blog of Jeyadev R, AI engineer"
        title="Everything I write and share"
        lead="Long-form articles, LinkedIn updates on launches and hackathons, and YouTube demos, in one place."
        actions={[
          { href: '/writing', label: 'Read articles', primary: true },
          { href: PROFILE_URL, label: 'LinkedIn', external: true },
        ]}
        stats={[
          { value: articles.length, label: 'Articles' },
          { value: posts.length, label: 'LinkedIn posts' },
          { value: videos.length, label: 'Videos' },
        ]}
        visual={
          <div className={styles.stackCard}>
            {[
              ...latestArticles.slice(0, 2).map((a) => ({ k: 'Article', t: a.title, href: `/writing/${a.slug}`, d: fmtDate(a.date) })),
              ...latestPosts.slice(0, 2).map((p) => ({ k: 'Post', t: p.title, href: '/linkedin', d: fmtDate(p.date) })),
              ...latestVideos.slice(0, 1).map((v) => ({ k: 'Video', t: v.title, href: '/videos', d: v.length })),
            ].map((r, i) => (
              <Link key={r.t} href={r.href} className={styles.stackRow} style={{ '--i': i }}>
                <span>{r.k.slice(0, 2)}</span><strong>{r.t}</strong><small>{r.d}</small>
              </Link>
            ))}
          </div>
        }
      />

      <section>
        <SectionHead n={1} label="Articles" title="Technical write-ups">
          <Link href="/writing" className={styles.seeAll}>All articles <ArrowRight size={16} aria-hidden="true" /></Link>
        </SectionHead>
        <ul className={styles.grid}>
          {latestArticles.slice(0, 3).map((a) => <li key={a.slug}><ArticleCard a={a} /></li>)}
        </ul>
      </section>

      <section>
        <SectionHead n={2} label="LinkedIn" title="Launches, hackathons and talks">
          <Link href="/linkedin" className={styles.seeAll}>All {posts.length} posts <ArrowRight size={16} aria-hidden="true" /></Link>
        </SectionHead>
        <ul className={styles.grid}>
          {latestPosts.map((p) => <li key={p.urn}><PostCard p={p} /></li>)}
        </ul>
      </section>

      <section>
        <SectionHead n={3} label="Videos" title="Demos and tutorials">
          <Link href="/videos" className={styles.seeAll}>All {videos.length} videos <ArrowRight size={16} aria-hidden="true" /></Link>
        </SectionHead>
        <ul className={styles.grid}>
          {latestVideos.map((v) => <li key={v.id}><VideoCard v={v} /></li>)}
        </ul>
      </section>
    </PageShell>
  )
}
