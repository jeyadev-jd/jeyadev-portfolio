import Link from 'next/link'
import profile from '@/data/profile.json'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import styles from '@/styles/pages/Content.module.css'

// Shared frame for the crawlable sub-pages (/about, /projects, /projects/[slug]).
// html/body are overflow:hidden for the cinematic home page, so this <main>
// is the scroll container here.
export default function PageShell({ children, breadcrumbs = [] }) {
  return (
    <>
      <SiteNav name={profile.name.full} />
      <main className={styles.page}>
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
            <ol>
              {breadcrumbs.map(({ name, href }, i) => (
                <li key={href}>
                  {i < breadcrumbs.length - 1 ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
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
