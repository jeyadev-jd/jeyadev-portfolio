import { withSeo } from '@/lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import { SITE_URL } from '@/lib/siteConfig'
import profile from '@/data/profile.json'
import { projects } from '@/lib/projects'
import { highlights } from '@/lib/highlights'
import PageShell, { JsonLd, breadcrumbSchema } from '@/components/pages/PageShell'
import styles from '@/styles/pages/Content.module.css'
import a from '@/styles/pages/About.module.css'
import content from '@/data/content.json'
import { ArrowRight, ArrowUpRight, Award, Briefcase, Globe, GraduationCap, Mail, MapPin, User } from 'lucide-react'
import { BrandIcon, hasIcon } from '@/components/site/Icons'
import ProjectCard from '@/components/projects/ProjectCard'
import { getImpact } from '@/lib/projectImpact'

const fullName = profile.name.full
const title = `About ${fullName}: ${profile.roles.short} in ${profile.location.based.split(',')[0]}`
const description = `${fullName} is an ${profile.roles.short} and full-stack developer from ${profile.location.based}, studying ${profile.education.degree} at ${profile.education.institution}. Experience, skills and education.`

export const metadata = withSeo('/about', {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'profile',
    url: '/about',
    siteName: fullName,
    title: `${title} | ${fullName}`,
    description,
    images: [{ url: '/brand/jeyadev.webp', width: 1190, height: 1322, alt: `${fullName}, ${profile.roles.short}` }],
  },
})

const crumbs = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
]

const featured = ['scamshield', 'sret-rag', 'absorbai'].map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean)

export default function AboutPage() {
  return (
    <PageShell breadcrumbs={crumbs}>
      <JsonLd data={breadcrumbSchema(crumbs, SITE_URL)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: title,
          url: `${SITE_URL}/about`,
          description,
          mainEntity: { '@id': `${SITE_URL}/#person` },
        }}
      />

      <header className={a.hero}>
        <div className={a.portrait}>
          <Image src="/brand/jeyadev.webp" alt={`${fullName}, ${profile.roles.short} from ${profile.location.based}`} fill priority sizes="(max-width: 860px) 70vw, 380px" />
        </div>
        <div className={a.heroText}>
          <p className={styles.eyebrow}>About</p>
          <h1 className={a.title}><span className="h1-kicker">About Jeyadev R, AI/ML engineer</span>I build AI that leaves the notebook.</h1>
          <p className={a.lead}>
            {fullName} · {profile.roles.short} and full-stack developer in {profile.location.based}. {profile.education.degree} student who learns by shipping.
          </p>
          <dl className={a.stats}>
            {profile.stats.map((s) => <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}
          </dl>
          <div className={a.actions}>
            <Link href="/projects" className={a.btn}>See my work <ArrowRight size={16} aria-hidden="true" /></Link>
            <a href={`mailto:${profile.email}`} className={a.btnGhost}><Mail size={16} aria-hidden="true" /> Email me</a>
          </div>
        </div>
      </header>

      <section className={a.split} aria-labelledby="story">
        <h2 id="story" className={a.label}>My story</h2>
        <div className={a.story}>
          <p className={a.pull}>{content.statement}</p>
          <ul className={a.focus}>
            {content.services.map((sv) => <li key={sv.title}><strong>{sv.title}</strong>{sv.tags.join(' · ')}</li>)}
          </ul>
        </div>
      </section>

      <section className={a.split} aria-labelledby="facts">
        <h2 id="facts" className={a.label}>Quick facts</h2>
        <dl className={a.facts}>
          <div><GraduationCap size={20} aria-hidden="true" /><dt>Education</dt><dd>{profile.education.degree}, {profile.education.institution} ({profile.education.period})</dd></div>
          <div><MapPin size={20} aria-hidden="true" /><dt>Based in</dt><dd>{profile.location.based} · {profile.location.availability}</dd></div>
          <div><Mail size={20} aria-hidden="true" /><dt>Contact</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
          <div><User size={20} aria-hidden="true" /><dt>Also written as</dt><dd>R Jeyadev, Jayadev R</dd></div>
        </dl>
      </section>

      <section className={a.split} aria-labelledby="experience">
        <h2 id="experience" className={a.label}>Experience</h2>
        <ol className={a.exp}>
          {profile.experience.map((e) => (
            <li key={e.id}>
              <div className={a.logo}>{e.logo ? <Image src={e.logo} alt={`${e.company} logo`} width={48} height={48} /> : <Briefcase size={20} aria-hidden="true" />}</div>
              <div>
                <p className={a.when}>{e.period}{e.periodEnd ? ` to ${e.periodEnd}` : ''} · {e.type}</p>
                <h3>{e.role}</h3>
                <p className={a.where}>{e.company}</p>
                <p>{e.bullets?.[0] ?? e.desc}</p>
                {e.tech?.length > 0 && (
                  <ul className={a.chips}>{e.tech.map((t) => <li key={t}>{hasIcon(t) && <BrandIcon name={t} size={13} />}{t}</li>)}</ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={a.split} aria-labelledby="shipped">
        <h2 id="shipped" className={a.label}>Live in production</h2>
        <ul className={a.live}>
          {[
            ['https://aspcv.com', 'aspcv.com', 'Corporate site for Aspiration Cleantech Ventures. WordPress with a custom Astra child theme.'],
            ['https://aspcvacademy.com', 'aspcvacademy.com', 'Training platform for Aspiration Cleantech Academy, taking applications from across India.'],
            ['/projects/aspcv-crm', 'ASPCV CRM', 'Full-stack CRM and ERP: leads, projects, HR, payroll, inventory and invoicing. In daily use.'],
          ].map(([href, name, text]) => (
            <li key={name}>
              <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <Globe size={20} aria-hidden="true" />
                <strong>{name}</strong>
                <span>{text}</span>
                <ArrowUpRight size={18} aria-hidden="true" className={a.liveGo} />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={a.split} aria-labelledby="highlights">
        <h2 id="highlights" className={a.label}>Recognition</h2>
        <ul className={a.awards}>
          {highlights.map((h) => (
            <li key={h.title}><Award size={18} aria-hidden="true" /><div><h3>{h.title}</h3><p>{h.detail}</p></div></li>
          ))}
        </ul>
      </section>

      <section className={a.split} aria-labelledby="skills">
        <h2 id="skills" className={a.label}>Toolkit</h2>
        <ul className={a.skills}>
          {profile.skills.map((s) => <li key={s}>{hasIcon(s) && <BrandIcon name={s} size={22} />}<span>{s}</span></li>)}
        </ul>
      </section>

      <section aria-labelledby="selected">
        <h2 id="selected" className={styles.h2}>Selected projects</h2>
        <ul className={a.projects}>
          {featured.map((p) => <li key={p.slug}><ProjectCard p={p} metric={getImpact(p.slug)[0]} compact /></li>)}
        </ul>
      </section>
    </PageShell>
  )
}
