'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

/**
 * Солнце / тумблер / луна, как в референсе: фиксирован в правом верхнем углу.
 * До гидрации рендерим «тёмное» состояние — тема по умолчанию тёмная,
 * поэтому расхождение не мигает.
 */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = mounted ? resolvedTheme !== 'light' : true

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Переключить тему"
      aria-pressed={isDark}
      title="Светлая / тёмная тема"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <svg
        className="t-sun"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <span className="t-track" aria-hidden="true">
        <span className="t-knob" />
      </span>
      <svg
        className="t-moon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  )
}
