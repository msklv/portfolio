'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
  { href: '/', label: 'Обо мне' },
  { href: '/posts', label: 'Статьи' },
  { href: '/certificates', label: 'Сертификаты' }
]

const SOCIALS = [
  {
    href: 'https://calendly.com/msokolov',
    label: 'Записаться на встречу',
    text: 'Встреча',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    )
  },
  {
    href: 'https://github.com/msklv',
    label: 'GitHub',
    icon: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  },
  {
    href: 'https://www.linkedin.com/in/sokolovmichael',
    label: 'LinkedIn',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <path d="M8 11v5M8 8v.5M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
      </>
    )
  },
  {
    href: 'https://t.me/agile4dev',
    label: 'Telegram-канал Agile🚀Dev',
    icon: <path d="M21.5 4.5 2.5 11.5l7 2m12-9L14 19.5l-4.5-6m0 0 8.5-9" />
  },
  {
    href: 'https://msklv.medium.com',
    label: 'Medium',
    icon: (
      <path
        fill="currentColor"
        stroke="none"
        d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42s-3.39-2.88-3.39-6.42 1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42ZM24 12c0 3.17-.53 5.75-1.19 5.75s-1.19-2.58-1.19-5.75.53-5.75 1.19-5.75S24 8.83 24 12Z"
      />
    )
  },
  {
    href: 'mailto:michael@sokolov.im',
    label: 'Почта michael@sokolov.im',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m2 7 10 7 10-7" />
      </>
    )
  },
  {
    href: '/feed.xml',
    label: 'RSS-лента',
    icon: <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 19a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
  }
]

export default function SiteSidebar() {
  const pathname = usePathname() || '/'
  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header className="sidebar">
      <div className="sidebar-top">
        <Link href="/" className="name">
          Михаил Соколов
          <span className="dot" aria-hidden="true" />
        </Link>
        <p className="role">GenAI Architect · Engineering Manager</p>
        <p className="tagline">
          Более 20 лет в ИТ. Проектирую сложные системы и руковожу инженерными
          командами. Создаю экосистемы для прозрачной и безопасной совместной
          работы людей и ИИ-агентов.
        </p>
        <p className="status">
          <span className="status-dot" aria-hidden="true" />
          Открыт к сотрудничеству с научными командами в химии, биологии и материаловедении
        </p>

        <div className="portrait">
          <Image
            src="/images/michael-sokolov-2024-v2.jpg"
            alt="Михаил Соколов"
            width={947}
            height={947}
            priority
            sizes="(max-width: 1023px) 72px, 280px"
          />
        </div>

        <nav className="nav" aria-label="Разделы сайта">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={isActive(item.href) ? 'active' : undefined}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  <span className="nav-line" aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="socials">
        {SOCIALS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            className={item.text ? 'social-link social-link--text' : 'social-link'}
            {...(item.href.startsWith('http')
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {item.icon}
            </svg>
            {item.text ? <span>{item.text}</span> : null}
          </a>
        ))}
      </div>
    </header>
  )
}
