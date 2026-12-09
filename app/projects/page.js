import { withSeo } from '@/lib/seo'
import { SITE_URL } from '@/lib/siteConfig'
import profile from '@/data/profile.json'
import { projects, category } from '@/lib/projects'
import { getImpact, impact } from '@/lib/projectImpact'
import ProjectCard from '@/components/projects/ProjectCard'
import ProjectBrowser from '@/components/projects/ProjectBrowser'
import ps from '@/styles/projects/Projects.module.css'
import PageShell, { JsonLd, breadcrumbSchema } from '@/components/pages/PageShell'
import styles from '@/styles/pages/Content.module.css'

const fullName = profile.name.full
const title = 'Projects: AI, Machine Learning & Full-Stack'
const description = `${projects.length} projects by ${fullName}, an AI/ML engineer in ${profile.location.based}: machine learning, computer vision, NLP and RAG systems, trading bots, and production full-stack apps, with source code.`

export const metadata = withSeo('/projects', {
  title,
  description,
  alternates: { canonical: '/projects' },
  openGraph: {
    type: 'website',
    url: '/projects',
    siteName: fullName,
    title: `${title} | ${fullName}`,
    description,
    images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: `Projects by ${fullName}` }],
  },
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/projects' },
]

const categories = [...new Set(projects.map((p) => category(p.type)))]
const counts = Object.fromEntries(categories.map((c) => [c, projects.filter((p) => category(p.type) === c).length]))
const measured = projects.filter((p) => impact[p.slug]).length
const SPOTLIGHT = ['scamshield', 'sret-rag', 'phys-trust-lite']
const spotlight = SPOTLIGHT.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
// Only what the cards render is sent to the client component.
// Small categories (one or two projects) are grouped so the filter stays short.
const group = (p) => (counts[category(p.type)] >= 3 ? category(p.type) : 'Tools & learning')
const filterCategories = [...new Set(projects.map(group))]
const items = projects.map((p) => ({
    category: group(p),
    metric: getImpact(p.slug)[0] ?? null,
    p: { slug: p.slug, title: p.title, subtitle: p.subtitle, type: p.type, image: p.image, tech: p.tech },
  }))

export default function ProjectsPage() {
  return (
    <PageShell breadcrumbs={crumbs}>
      <JsonLd data={breadcrumbSchema(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `${title} | ${fullName}`,
          url: `${SITE_URL}/projects`,
          description,
          author: { '@id': `${SITE_URL}/#person` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: projects.length,
            itemListElement: projects.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `${SITE_URL}/projects/${p.slug}`,
              name: p.title,
            })),
          },
        }}
      />

      <header className={ps.head}>
        <p className={styles.eyebrow}>Portfolio · {projects.length} projects</p>
        <h1 className={styles.h1}>Projects that ship, with numbers to back them</h1>
        <p className={styles.lead}>
          Machine learning, computer vision, RAG and full-stack apps. Every project links to its source, and every number
          below comes from the project itself.
        </p>
        <dl className={ps.counts}>
          <div><dt>{projects.length}</dt><dd>projects built</dd></div>
          <div><dt>{counts.AI}</dt><dd>AI and ML systems</dd></div>
          <div><dt>{counts['Full-Stack']}</dt><dd>full-stack apps</dd></div>
          <div><dt>{measured}</dt><dd>with measured results</dd></div>
        </dl>
      </header>

      <section aria-labelledby="spotlight" className={ps.spot}>
        <h2 id="spotlight" className={styles.h2}>Spotlight</h2>
        <ul className={ps.spotGrid}>
          {spotlight.map((p, i) => (
            <li key={p.slug} className={i === 0 ? ps.wide : undefined}>
              <ProjectCard p={p} metric={getImpact(p.slug)[0]} size={i === 0 ? 'wide' : 'normal'} priority={i < 3} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-projects">
        <h2 id="all-projects" className={styles.h2}>All projects</h2>
        <ProjectBrowser items={items} categories={filterCategories} />
      </section>
    </PageShell>
  )
}
