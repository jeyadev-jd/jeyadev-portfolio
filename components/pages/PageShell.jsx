import profile from '@/data/profile.json'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import styles from '@/styles/pages/Content.module.css'

// Shared frame for inner pages. Breadcrumbs are not drawn; each page still sends
// them to search engines as BreadcrumbList JSON-LD (see breadcrumbSchema).
export default function PageShell({ children }) {
  return (
    <>
      <SiteNav name={profile.name.full} />
      <main className={styles.page}>
        <div className={styles.content}>{children}</div>
      </main>
      <SiteFooter />
    </>
  )
}

export function breadcrumbSchema(items, siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, href }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${siteUrl}${href === '/' ? '' : href}`,
    })),
  }
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
