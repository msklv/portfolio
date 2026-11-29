import { Head } from 'nextra/components'
import { ThemeProvider } from 'next-themes'
import 'nextra-theme-blog/style.css'
import '../styles/main.css'
import SiteSidebar from '../components/site-sidebar'
import ThemeToggle from '../components/theme-toggle'

export const metadata = {
  title: 'Михаил Соколов — Architect Manager в Tech & GenAI',
  description:
    'Привет 👋, занимаюсь отладкой процесса разработки масштабных систем в области Менеджмента, архитектуры, GenAI и DevOps.',
  alternates: {
    types: {
      'text/markdown': '/llms.txt'
    }
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <Head
        backgroundColor={{ dark: '#1e1d1b', light: '#faf4ed' }}
        faviconGlyph="🧭"
      />
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ThemeToggle />
          <div className="layout">
            <SiteSidebar />
            <main className="content">
              {children}
              <footer className="site-footer">
                <span>
                  © {new Date().getFullYear()} Михаил Соколов · sokolov.im
                </span>
                <span className="site-footer-links">
                  <a href="mailto:michael@sokolov.im">Почта</a>
                  <a href="/llms.txt" title="Версия сайта для LLM и агентов">
                    llms.txt
                  </a>
                  <a href="/feed.xml">RSS</a>
                </span>
              </footer>
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
