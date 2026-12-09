'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { BookOpen, FolderKanban, House, Send, UserRound } from 'lucide-react'
import styles from '@/styles/site/MobileDock.module.css'

const items = [
  { href: '/', label: 'Home', Icon: House },
  { href: '/projects', label: 'Work', Icon: FolderKanban },
  { href: '/about', label: 'About', Icon: UserRound },
  { href: '/writing', label: 'Articles', Icon: BookOpen },
]

const isActive = (path, href) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`))

// App-style bottom navigation for phones. Slides away while scrolling down to
// read, comes back on the slightest scroll up.
export default function MobileDock() {
  const path = usePathname()
  const [hidden, setHidden] = useState(false)
  const last = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 40
      if (y < 80 || atBottom || y < last.current - 4) setHidden(false)
      else if (y > last.current + 6) setHidden(true)
      last.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={styles.dock} data-hidden={hidden} aria-label="Quick navigation">
      <div className={styles.bar}>
        {items.map(({ href, label, Icon }) => {
          const active = isActive(path, href)
          return (
            <Link key={href} href={href} className={styles.item} aria-current={active ? 'page' : undefined}>
              <Icon size={21} strokeWidth={active ? 2.3 : 1.8} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          )
        })}
        <Link href="/hire" className={styles.hire} aria-current={isActive(path, '/hire') ? 'page' : undefined}>
          <Send size={18} strokeWidth={2.1} aria-hidden="true" />
          <span>Hire</span>
        </Link>
      </div>
    </nav>
  )
}
