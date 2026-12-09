import Image from 'next/image'
import Link from 'next/link'
import profile from '@/data/profile.json'
import { projects, snippet, category } from '@/lib/projects'
import { articles } from '@/lib/articles'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import styles from '@/styles/site/Home.module.css'

const FEATURED = ['scamshield', 'phys-trust-lite', 'sret-rag', 'absorbai', 'pollumap-v3', 'polybot']

export default function Home() {
  const featured = FEATURED.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
  const marquee = [...profile.skills, ...profile.skills]
  return (
    <>
      <SiteNav />
      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCard}>
            <div className={styles.heroText}>
              <p className={styles.eyebrow}>{profile.roles.detailed}</p>
              <h1 id="hero-title">
                AI Engineer <span>&amp; Full-Stack Developer</span> in Chennai
              </h1>
              <p className={styles.lead}>{profile.tagline}</p>
              <div className={styles.btns}>
                <Link href="/projects" className={styles.btnDark}>View projects</Link>
                <a href="#contact" className={styles.btnLight}>Get in touch</a>
              </div>
              <dl className={styles.stats}>
                {profile.stats.map((s) => (
                  <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
                ))}
              </dl>
            </div>
            <div className={styles.heroImg}>
              <Image src="/brand/jeyadev.webp" alt={`${profile.name.full}, ${profile.roles.short} from ${profile.location.based}`} width={1190} height={1322} priority sizes="(max-width: 860px) 80vw, 520px" />
            </div>
            <Link href="/hire" className={styles.glass}>
              <span className={styles.glassSmall}>{profile.available ? 'Available for work' : 'Currently booked'}</span>
              <strong>Hire an AI engineer</strong>
              <span className={styles.glassSmall}>{profile.location.availability}. Share a few details and I will reply with a clear plan.</span>
              <i aria-hidden="true">↗</i>
            </Link>
          </div>
          <div className={styles.marquee} aria-label="Core skills">
            <ul>{marquee.map((s, i) => <li key={i} aria-hidden={i >= profile.skills.length}>{s}</li>)}</ul>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="about-title">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>About</p>
            <h2 id="about-title">Learns by building, ships working systems</h2>
            <p className={styles.body}>{profile.bio}</p>
            <p className={styles.meta}>{profile.education.degree}, {profile.education.institution} ({profile.education.period}).</p>
            <Link href="/about" className={styles.more}>More about me →</Link>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="projects-title">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Selected work</p>
            <h2 id="projects-title">AI, machine learning and full-stack projects</h2>
            <div className={styles.grid}>
              {featured.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className={styles.card}>
                  <div className={styles.thumb}>
                    <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="(max-width: 860px) 100vw, 380px" />
                  </div>
                  <span className={styles.tag}>{category(p.type)}</span>
                  <h3>{p.title}</h3>
                  <p>{snippet(p.desc, 120)}</p>
                </Link>
              ))}
            </div>
            <Link href="/projects" className={styles.more}>All {projects.length} projects →</Link>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="exp-title">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Experience</p>
            <h2 id="exp-title">Internships and applied research</h2>
            <ol className={styles.timeline}>
              {profile.experience.map((e) => (
                <li key={e.id}>
                  <span className={styles.period}>{e.period} to {e.periodEnd}</span>
                  <div>
                    <h3>{e.role}</h3>
                    <p className={styles.meta}>{e.company}, {e.location}</p>
                    <p>{e.bullets[0]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="writing-title">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Articles</p>
            <h2 id="writing-title">Technical write-ups with real numbers</h2>
            <div className={styles.articles}>
              {articles.slice(0, 3).map((a) => (
                <Link key={a.slug} href={`/writing/${a.slug}`} className={styles.article}>
                  <time dateTime={a.date}>{a.date}</time>
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                </Link>
              ))}
            </div>
            <Link href="/writing" className={styles.more}>All articles →</Link>
          </div>
        </section>

        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <div className={styles.contactCard}>
            <h2 id="contact-title">Let&apos;s build something that works</h2>
            <p>Open to internships, freelance and full-time roles in AI/ML and full-stack development.</p>
            <a href={`mailto:${profile.email}`} className={styles.btnDark}>{profile.email}</a>
            <div className={styles.socials}>
              {profile.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="me noopener noreferrer">{s.label}</a>)}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
