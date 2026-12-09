'use client'

import Link from 'next/link'
import Logo from '@/components/site/Logo'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useLenis } from 'lenis/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import styles from '@/styles/site/SiteNav.module.css'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/writing', label: 'Articles' },
  { href: '/blog', label: 'Blog' },
  { href: '/videos', label: 'Videos' },
]

const isActive = (path, href) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`))

export default function SiteNav({ name }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const lenis = useLenis()
  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open, lenis])

  return (
    <header className={styles.bar} data-scrolled={scrolled} data-open={open}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={`${name}, home`} onClick={() => setOpen(false)}>
          <span className={styles.mark}><Logo size={42} /></span>
          <span className={styles.word}>
            <strong>{name}</strong>
            <small>AI / ML Engineer</small>
          </span>
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={styles.link} aria-current={isActive(path, l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.right}>
          <Link href="/hire" className={styles.cta}>
            <span>Hire me</span>
            <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <button type="button" className={styles.burger} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" className={styles.sheet} hidden={!open}>
        {[...links, { href: '/hire', label: 'Hire me' }, { href: '/#contact', label: 'Contact' }].map((l, i) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={styles.sheetLink} style={{ '--i': i }} aria-current={isActive(path, l.href) ? 'page' : undefined}>
            <span>{String(i + 1).padStart(2, '0')}</span>{l.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
