import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Award, Brain, Briefcase, CodeXml, GraduationCap, MapPin, MessagesSquare, ScanEye } from 'lucide-react'
import profile from '@/data/profile.json'
import content from '@/data/content.json'
import { projects, snippet } from '@/lib/projects'
import { articles } from '@/lib/articles'
import { highlights } from '@/lib/highlights'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import { BrandIcon, hasIcon } from '@/components/site/Icons'
import faq from '@/data/faq.json'
import { SITE_URL } from '@/lib/siteConfig'
import styles from '@/styles/site/Home.module.css'

const fullName = profile.name.full

// Home-only structured data: this page is the profile, lists the projects, and
// answers the questions people ask search engines and AI assistants about Jeyadev.
const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: 'Jeyadev R | AI/ML Engineer & Full-Stack Developer in Chennai',
      dateModified: '2026-12-09',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#person` },
      primaryImageOfPage: { '@id': `${SITE_URL}/#photo` },
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#projects`,
      name: `Projects by ${fullName}`,
      numberOfItems: projects.length,
      itemListElement: projects.map((proj, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: proj.title,
          alternativeHeadline: proj.subtitle,
          description: proj.desc,
          url: `${SITE_URL}/projects/${proj.slug}`,
          sameAs: proj.link,
          image: `${SITE_URL}${proj.image}`,
          keywords: proj.tech.join(', '),
          author: { '@id': `${SITE_URL}/#person` },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}

const title = 'Jeyadev R | AI/ML Engineer & Full-Stack Developer in Chennai'
const description =
  'Jeyadev R is an AI/ML engineer and full-stack developer in Chennai, India, building machine learning models, RAG systems, computer vision and Next.js apps.'

export const metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'Jeyadev R', 'AI engineer Chennai', 'machine learning engineer India', 'AI/ML engineer portfolio',
    'full-stack developer Chennai', 'RAG developer', 'computer vision engineer', 'Next.js developer India',
    'hire AI engineer', 'AI intern Chennai', 'Python machine learning developer',
  ],
  alternates: { canonical: '/' },
  openGraph: { url: '/', title, description },
  twitter: { title, description },
}

const serviceIcons = { brain: Brain, eye: ScanEye, rag: MessagesSquare, code: CodeXml }

// "31+" -> { n: 31, suffix: '+' } so the number can count up in CSS.
const splitStat = (v) => {
  const m = /^(\d+)(.*)$/.exec(v)
  return m ? { n: Number(m[1]), suffix: m[2] } : { n: null, suffix: v }
}

export default function Home() {
  const featured = content.featured.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
  const skills = profile.skills.filter(hasIcon)
  const words = content.statement.split(' ')
  const pad = (i) => String(i + 1).padStart(2, '0')

  return (
    <>
      <SiteNav name={profile.name.full} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }} />
      <main id="main">
        {/* ─── Hero ─── */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCard}>
            <div className={styles.heroText}>
              <p className={`${styles.status} enter`}>
                <span className={styles.dot} aria-hidden="true" />
                {profile.available ? 'Available for internships & projects' : 'Currently booked'}
              </p>
              <h1 id="hero-title" className={styles.heroTitle}>
                <span className="h1-kicker">Jeyadev R, Chennai</span>
                <span className={styles.line}><span className={styles.word}>AI Engineer</span></span>
                <span className={styles.line}><span className={`${styles.word} ${styles.mute}`}>& Full-Stack</span></span>
                <span className={styles.line}><span className={`${styles.word} ${styles.mute}`}>Developer</span></span>
              </h1>
              <p className={`${styles.lead} enter`} style={{ '--d': 4 }}>
                {profile.name.full} builds machine learning, computer vision, RAG and production web systems in {profile.location.based}.
              </p>
              <div className={`${styles.btns} enter`} style={{ '--d': 5 }}>
                <Link href="/projects" className={styles.btnDark}>View projects <ArrowRight size={17} aria-hidden="true" /></Link>
                <a href="#contact" className={styles.btnLight}>Get in touch</a>
              </div>
              <dl className={`${styles.stats} enter`} style={{ '--d': 6 }}>
                {profile.stats.map((s) => {
                  const { n, suffix } = splitStat(s.value)
                  return (
                    <div key={s.label}>
                      <dt>
                        {n !== null ? <span className={styles.count} style={{ '--to': n }} aria-hidden="true" /> : null}
                        <span aria-hidden="true">{suffix}</span>
                        <span className={styles.sr}>{s.value}</span>
                      </dt>
                      <dd>{s.label}</dd>
                    </div>
                  )
                })}
              </dl>
            </div>

            <div className={styles.heroImg}>
              <Image
                src="/brand/jeyadev.webp"
                alt={`${profile.name.full}, ${profile.roles.short} from ${profile.location.based}`}
                width={1190}
                height={1322}
                priority
                fetchPriority="high"
                sizes="(max-width: 960px) 90vw, 560px"
              />
            </div>

            <Link href="/hire" className={styles.glass}>
              <span className={styles.glassSmall}>Work with me</span>
              <strong>Open to new projects</strong>
              <span className={styles.glassSmall}>Share a few details and I&apos;ll get back with a clear direction.</span>
              <span className={styles.glassBtn} aria-hidden="true"><ArrowUpRight size={20} /></span>
            </Link>
          </div>

          {/* ─── Tech marquee ─── */}
          <div className={styles.marquee} aria-label="Technologies I work with">
            <ul className={styles.track}>
              {[0, 1].map((copy) =>
                skills.map((s) => (
                  <li key={`${copy}-${s}`} aria-hidden={copy === 1 ? true : undefined}>
                    <span className={styles.tile}><BrandIcon name={s} size={22} /></span>
                    <span>{s}</span>
                  </li>
                )),
              )}
            </ul>
          </div>
        </section>

        {/* ─── Statement ─── */}
        <section className={styles.section} aria-labelledby="intro-title">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}><span>01</span> Introduction</p>
            <h2 id="intro-title" className={styles.sr}>About {profile.name.full}</h2>
            <p className={styles.statement}>
              {words.map((w, i) => <span key={i} className={styles.sw}>{w} </span>)}
            </p>
            <div className={styles.facts}>
              <div className="reveal"><GraduationCap size={22} aria-hidden="true" /><p><strong>{profile.education.degree}</strong>{profile.education.institution}, {profile.education.period}</p></div>
              <div className="reveal"><MapPin size={22} aria-hidden="true" /><p><strong>Based in {profile.location.based}</strong>{profile.location.availability}</p></div>
              <div className="reveal"><Briefcase size={22} aria-hidden="true" /><p><strong>{profile.experience.length} roles</strong>Internships, research and student leadership</p></div>
            </div>
            <Link href="/about" className={styles.more}>More about me <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>

        {/* ─── Services ─── */}
        <section className={styles.section} aria-labelledby="services-title">
          <div className={styles.wrap}>
            <div className={styles.head}>
              <p className={styles.eyebrow}><span>02</span> What I do</p>
              <h2 id="services-title">AI and full-stack engineering, end to end</h2>
            </div>
            <ul className={styles.services}>
              {content.services.map((s, i) => {
                const Icon = serviceIcons[s.icon]
                return (
                  <li key={s.title} className={`${styles.service} reveal`}>
                    <span className={styles.serviceNo}>{pad(i)}</span>
                    <span className={styles.serviceIcon}><Icon size={26} strokeWidth={1.7} aria-hidden="true" /></span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <ul className={styles.chips}>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* ─── Work (stacking cards) ─── */}
        <section className={styles.section} aria-labelledby="work-title">
          <div className={styles.wrap}>
            <div className={styles.headRow}>
              <div className={styles.head}>
                <p className={styles.eyebrow}><span>03</span> Selected work</p>
                <h2 id="work-title">Projects in machine learning, RAG and web</h2>
              </div>
              <Link href="/projects" className={styles.more}>All {projects.length} projects <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <ol className={styles.stack}>
              {featured.map((p, i) => (
                <li key={p.slug} className={styles.stackItem} style={{ '--i': i }}>
                  <Link href={`/projects/${p.slug}`} className={styles.workCard}>
                    <div className={styles.workText}>
                      <span className={styles.workNo}>{pad(i)} / {pad(featured.length - 1)}</span>
                      <span className={styles.workType}>{p.type}</span>
                      <h3>{p.title}</h3>
                      <p className={styles.workSub}>{p.subtitle}</p>
                      <p>{snippet(p.desc, 170)}</p>
                      <ul className={styles.workTech} aria-label="Tech stack">
                        {p.tech.slice(0, 5).map((t) => (
                          <li key={t}>{hasIcon(t) ? <BrandIcon name={t} size={14} /> : null}{t}</li>
                        ))}
                      </ul>
                      <span className={styles.workLink}>Case study <ArrowUpRight size={16} aria-hidden="true" /></span>
                    </div>
                    <div className={styles.workImg}>
                      <Image src={p.image} alt={`${p.title}: ${p.subtitle}`} fill sizes="(max-width: 960px) 100vw, 620px" />
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ─── Experience ─── */}
        <section className={styles.section} aria-labelledby="exp-title">
          <div className={styles.wrap}>
            <div className={styles.head}>
              <p className={styles.eyebrow}><span>04</span> Experience</p>
              <h2 id="exp-title">Internships, research and leadership</h2>
            </div>
            <ol className={styles.timeline}>
              {profile.experience.map((e) => (
                <li key={e.id} className="reveal">
                  <span className={styles.period}>{e.period}{e.periodEnd ? ` to ${e.periodEnd}` : ''}</span>
                  <div className={styles.expLogo}>
                    {e.logo ? <Image src={e.logo} alt={`${e.company} logo`} width={44} height={44} /> : <Briefcase size={20} aria-hidden="true" />}
                  </div>
                  <div>
                    <h3>{e.role}</h3>
                    <p className={styles.meta}>{e.company} · {e.location}</p>
                    <p>{e.bullets?.[0] ?? e.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ─── Recognition ─── */}
        <section className={styles.section} aria-labelledby="awards-title">
          <div className={styles.wrap}>
            <div className={styles.head}>
              <p className={styles.eyebrow}><span>05</span> Recognition</p>
              <h2 id="awards-title">Awards, hackathons and community</h2>
            </div>
            <ul className={styles.awards}>
              {highlights.slice(0, 6).map((h) => (
                <li key={h.title} className="reveal">
                  <Award size={20} strokeWidth={1.8} aria-hidden="true" />
                  <h3>{h.title}</h3>
                  <p>{h.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─── Articles ─── */}
        <section className={styles.section} aria-labelledby="writing-title">
          <div className={styles.wrap}>
            <div className={styles.headRow}>
              <div className={styles.head}>
                <p className={styles.eyebrow}><span>06</span> Articles</p>
                <h2 id="writing-title">Technical write-ups with real numbers</h2>
              </div>
              <Link href="/writing" className={styles.more}>All articles <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className={styles.articles}>
              {articles.slice(0, 3).map((a) => (
                <Link key={a.slug} href={`/writing/${a.slug}`} className={`${styles.article} reveal`}>
                  <time dateTime={a.date}>{new Date(a.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</time>
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                  <span className={styles.readMore}>Read article <ArrowUpRight size={15} aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FAQ: plain answers for search and voice queries ─── */}
        <section className={styles.faqSection} aria-labelledby="faq-title">
          <div className={styles.faqInner}>
            <div className={`${styles.faqHead} reveal`}>
              <p className={styles.eyebrow}><span>07</span> Questions</p>
              <h2 id="faq-title">Quick answers about Jeyadev</h2>
              <p>The short version, for recruiters, collaborators and anyone who searched my name.</p>
            </div>
            <div className={styles.faqList}>
              {faq.map((f, i) => (
                <details key={f.q} className="reveal" open={i === 0}>
                  <summary><h3>{f.q}</h3></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Contact ─── */}
        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <div className={`${styles.contactCard} reveal`}>
            <div className={styles.contactLogo}><Image src="/brand/jd-white-trim.png" alt="" width={1096} height={825} /></div>
            <p className={styles.eyebrowLight}>Contact</p>
            <h2 id="contact-title">Let&apos;s build something that works</h2>
            <p>Open to internships, freelance and full-time roles in AI/ML and full-stack development.</p>
            <div className={styles.contactBtns}>
              <a href={`mailto:${profile.email}`} className={styles.btnWhite}>{profile.email}</a>
              <Link href="/hire" className={styles.btnGhostLight}>Why hire me <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className={styles.socials}>
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="me noopener noreferrer">
                  <BrandIcon name={s.label} size={16} colored={false} /> {s.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
