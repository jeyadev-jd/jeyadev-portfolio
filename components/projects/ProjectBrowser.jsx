'use client'

import { startTransition, useState, ViewTransition } from 'react'
import styles from '@/styles/projects/Projects.module.css'

// Category filter over every project. Cards arrive already rendered on the server
// (so icon data never ships to the browser); filtering only hides some of them,
// and the grid animates between states.
export default function ProjectBrowser({ items, categories }) {
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? items : items.filter((i) => i.category === active)
  const count = (c) => (c === 'All' ? items.length : items.filter((i) => i.category === c).length)

  return (
    <>
      <div className={styles.tabs} role="toolbar" aria-label="Filter projects by category">
        {['All', ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            className={styles.tab}
            onClick={() => startTransition(() => setActive(c))}
          >
            {c} <span>{count(c)}</span>
          </button>
        ))}
      </div>
      <p className={styles.showing} aria-live="polite">Showing {shown.length} {active === 'All' ? '' : `${active} `}projects</p>
      <ul className={styles.grid}>
        {shown.map(({ slug, card }) => (
          <ViewTransition key={slug} name={`card-${slug}`} default="none" update="auto" enter="card-in" exit="card-out">
            <li>{card}</li>
          </ViewTransition>
        ))}
      </ul>
    </>
  )
}
