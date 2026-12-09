import { withSeo } from '@/lib/seo'
import Link from 'next/link'
import { SITE_URL } from '@/lib/siteConfig'
import profile from '@/data/profile.json'
import { videos, CHANNEL_URL } from '@/lib/videos'
import { getProject } from '@/lib/projects'
import PageShell, { JsonLd, breadcrumbSchema } from '@/components/pages/PageShell'
import { YouTubeEmbed } from '@/components/pages/Embeds'
import PageHero, { SectionHead } from '@/components/media/PageHero'
import { VideoCard } from '@/components/media/Cards'
import { BrandIcon } from '@/components/site/Icons'
import { totalMinutes } from '@/lib/format'
import { ArrowRight, Film, Play } from 'lucide-react'
import styles from '@/styles/pages/Media.module.css'

const fullName = profile.name.full
const title = 'Videos: Project Demos and Tutorials'
const description = `Project demos and tutorials by ${fullName}: air quality dashboards, an Arduino calculator, Linux Mint and MongoDB. Watch on YouTube.`

export const metadata = withSeo('/videos', {
  title,
  description,
  alternates: { canonical: '/videos' },
  openGraph: {
    type: 'website',
    url: '/videos',
    siteName: fullName,
    title: `${title} | ${fullName}`,
    description,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: `Videos by ${fullName}` }],
  },
})

const demos = videos.filter((v) => v.kind === 'demo')
const tutorials = videos.filter((v) => v.kind === 'tutorial')
const featured = demos[0]
const featuredProject = featured.project && getProject(featured.project)

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Videos', href: '/videos' },
]

export default function VideosPage() {
  return (
    <PageShell breadcrumbs={crumbs}>
      <JsonLd data={breadcrumbSchema(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          url: `${SITE_URL}/videos`,
          author: { '@id': `${SITE_URL}/#person` },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: videos.map((v, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'VideoObject',
                name: v.title,
                description: v.about,
                thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
                embedUrl: `https://www.youtube.com/embed/${v.id}`,
                url: `https://www.youtube.com/watch?v=${v.id}`,
              },
            })),
          },
        }}
      />
      <PageHero
        eyebrow="YouTube channel"
        icon={<Film aria-hidden="true" />}
        kicker="AI project demos and coding tutorials"
        title="Watch the builds"
        lead="Demos of AI and hardware projects I built, and step-by-step tutorials for the tools I use every day."
        actions={[
          { href: CHANNEL_URL, label: 'Subscribe on YouTube', primary: true, external: true, icon: <BrandIcon name="YouTube" size={18} colored={false} /> },
          { href: '/projects', label: 'See the projects' },
        ]}
        stats={[
          { value: videos.length, label: 'Videos' },
          { value: `${totalMinutes(videos.map((v) => v.length))} min`, label: 'Watch time' },
          { value: demos.length, label: 'Project demos' },
        ]}
        visual={
          <div className={styles.thumbs} aria-hidden="true">
            {videos.slice(0, 3).map((v) => <img key={v.id} src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="eager" decoding="async" />)}
            <span className={styles.playBadge}><Play size={28} fill="currentColor" /></span>
          </div>
        }
      />

      <section className={styles.spot} aria-label="Featured video">
        <div className={styles.videoMedia}>
          <YouTubeEmbed id={featured.id} title={featured.title} />
        </div>
        <div className={styles.spotBody}>
          <p className={styles.kind}>Featured · {featured.length}</p>
          <h2 className={styles.spotTitle}>{featured.title}</h2>
          <p>{featured.about}</p>
          {featuredProject && (
            <Link href={`/projects/${featuredProject.slug}`} className={styles.chipLink}>
              Case study: {featuredProject.title} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      <section>
        <SectionHead n={1} label="Project demos" title="Things I built, running" />
        <ul className={styles.grid}>
          {demos.filter((v) => v.id !== featured.id).map((v) => <li key={v.id}><VideoCard v={v} /></li>)}
        </ul>
      </section>

      <section>
        <SectionHead n={2} label="Tutorials" title="Set up your tools, step by step" />
        <ul className={styles.grid}>
          {tutorials.map((v) => <li key={v.id}><VideoCard v={v} /></li>)}
        </ul>
      </section>
    </PageShell>
  )
}
