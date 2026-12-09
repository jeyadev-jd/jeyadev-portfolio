import { withSeo } from '@/lib/seo'
import { SITE_URL } from '@/lib/siteConfig'
import profile from '@/data/profile.json'
import { posts, certifications, postUrl, PROFILE_URL, ACTIVITY_URL } from '@/lib/linkedin'
import PageShell, { JsonLd, breadcrumbSchema } from '@/components/pages/PageShell'
import PageHero, { SectionHead } from '@/components/media/PageHero'
import { CertCard, PostCard } from '@/components/media/Cards'
import { BrandIcon } from '@/components/site/Icons'
import { fmtDate, year } from '@/lib/format'
import styles from '@/styles/pages/Media.module.css'

const fullName = profile.name.full
const title = 'LinkedIn Posts, Hackathons and Certifications'
const description = `Posts, hackathon results, community sessions and certifications from ${fullName}, an AI engineer in ${profile.location.based}, with links to the original LinkedIn posts.`

export const metadata = withSeo('/linkedin', {
  title,
  description,
  alternates: { canonical: '/linkedin' },
  openGraph: {
    type: 'website',
    url: '/linkedin',
    siteName: fullName,
    title: `${title} | ${fullName}`,
    description,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: `${fullName} on LinkedIn` }],
  },
})

const byYear = Object.groupBy(posts, (p) => year(p.date))
const years = Object.keys(byYear).sort((a, b) => b - a)
// Launches and wins first in the hero list.
const highlights = posts.filter((p) => /scamshield|frontier|voteiq|rank|place|ibm z|council/i.test(p.title)).slice(0, 5)
const certs = [...certifications].sort((a, b) => b.date.localeCompare(a.date))
const issuers = Object.entries(Object.groupBy(certs, (c) => c.issuer.split(' — ')[0]))
  .map(([k, v]) => [k, v.length]).sort((a, b) => b[1] - a[1])

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'LinkedIn', href: '/linkedin' },
]

export default function LinkedInPage() {
  return (
    <PageShell breadcrumbs={crumbs}>
      <JsonLd data={breadcrumbSchema(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          url: `${SITE_URL}/linkedin`,
          about: { '@id': `${SITE_URL}/#person` },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: posts.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'SocialMediaPosting',
                headline: p.title,
                text: p.summary,
                datePublished: p.date,
                url: postUrl(p.urn),
                author: { '@id': `${SITE_URL}/#person` },
              },
            })),
          },
        }}
      />
      <PageHero
        eyebrow="LinkedIn"
        icon={<BrandIcon name="LinkedIn" size={16} colored={false} />}
        kicker="Jeyadev R on LinkedIn: posts and certifications"
        title="Launches, wins and lessons"
        lead="Project launches, hackathon results, community sessions I ran, and the certifications along the way. Each card opens the original post."
        actions={[
          { href: PROFILE_URL, label: 'Follow on LinkedIn', primary: true, external: true },
          { href: ACTIVITY_URL, label: 'All activity', external: true },
        ]}
        stats={[
          { value: posts.length, label: 'Posts' },
          { value: certifications.length, label: 'Certifications' },
          { value: years.length, label: 'Years active' },
        ]}
        visual={
          <div className={styles.stackCard}>
            {highlights.map((p, i) => (
              <a key={p.urn} href={postUrl(p.urn)} target="_blank" rel="noopener noreferrer" className={styles.stackRow} style={{ '--i': i }}>
                <span>{String(i + 1).padStart(2, '0')}</span><strong>{p.title}</strong><small>{fmtDate(p.date).slice(-8)}</small>
              </a>
            ))}
          </div>
        }
      />

      <section>
        <SectionHead n={1} label="Posts" title="By year" />
        {years.map((y) => (
          <div key={y} className={styles.yearGroup}>
            <p className={styles.year}>{y}<small>{byYear[y].length} posts</small></p>
            <ul className={styles.grid2}>
              {byYear[y].map((p) => <li key={p.urn}><PostCard p={p} /></li>)}
            </ul>
          </div>
        ))}
      </section>

      <section id="certifications">
        <SectionHead n={2} label="Certifications" title="Courses and badges" />
        <ul className={styles.issuers}>
          {issuers.map(([name, n]) => <li key={name}>{name}<b>{n}</b></li>)}
        </ul>
        <ul className={styles.certs}>
          {certs.map((c) => <li key={c.urn}><CertCard c={c} /></li>)}
        </ul>
      </section>
    </PageShell>
  )
}
