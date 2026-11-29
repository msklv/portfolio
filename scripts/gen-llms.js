const { promises: fs } = require('fs')
const path = require('path')
const matter = require('gray-matter')

/**
 * Генерирует машинночитаемое представление сайта:
 *   public/llms.txt       — индекс для LLM/агентов (спецификация llmstxt.org)
 *   public/llms-full.txt  — весь контент сайта одним markdown-файлом
 *   public/robots.txt     — открытый доступ + указатель на llms.txt
 * Запускается в `yarn build` перед `next build`.
 */

const SITE = 'https://sokolov.im'
const ROOT = path.join(__dirname, '..')
const OUT = path.join(ROOT, 'public')

const SITE_TITLE = 'Михаил Соколов — sokolov.im'
const SITE_SUMMARY =
  'Персональный сайт Михаила Соколова: GenAI Architect & Engineering Manager, ex-DevOps, ex-RTE. ' +
  '20+ лет в IT — архитектура масштабных систем, менеджмент, GenAI и LLM-агенты, DevOps/SRE, Agile/SAFe. ' +
  'Выступления и статьи, образование и сертификаты, контакты.'

const STATIC_PAGES = [
  { route: '/', file: 'app/page.mdx' },
  { route: '/certificates', file: 'app/certificates/page.mdx' }
]

/** Ссылки, которые не являются страницами сайта, но важны агенту. */
const EXTRA_LINKS = [
  ['Planning Poker', 'https://pp.sokolov.im/', 'утилита оценки Story Points'],
  ['GitHub', 'https://github.com/msklv', 'код и open-source'],
  ['LinkedIn', 'https://www.linkedin.com/in/sokolovmichael', 'профиль'],
  ['Medium', 'https://msklv.medium.com', 'блог'],
  ['VC.ru', 'https://vc.ru/id442842', 'публикации'],
  ['GetMentor', 'https://getmentor.dev/mentor/mihail-sokolov-819', 'менторство'],
  ['Calendly', 'https://calendly.com/msokolov', 'запись на встречу'],
  ['RSS', `${SITE}/feed.xml`, 'лента постов'],
  ['llms-full.txt', `${SITE}/llms-full.txt`, 'весь контент сайта одним файлом']
]

function absolutize(link) {
  if (link.startsWith('/')) return SITE + link
  return link
}

/** MDX -> markdown, пригодный для чтения моделью. */
function mdxToMarkdown(body) {
  let out = body

  // ESM-импорты/экспорты
  out = out.replace(/^\s*(import|export)\s[^\n]*\n?/gm, '')
  // JSX-комментарии
  out = out.replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
  // <style jsx>{...}</style>
  out = out.replace(/<style[\s\S]*?<\/style>/g, '')
  // <Image ... /> -> markdown
  out = out.replace(/<Image\b[\s\S]*?\/>/g, tag => {
    const src = (tag.match(/src=["']([^"']+)["']/) || [])[1]
    const alt = (tag.match(/alt=["']([^"']*)["']/) || [])[1] || ''
    return src ? `![${alt}](${absolutize(src)})` : ''
  })
  // <ZoomImage ... /> (иллюстрация с подписью) -> картинка + курсивная подпись
  out = out.replace(/<ZoomImage\b[\s\S]*?\/>/g, tag => {
    const src = (tag.match(/src=["']([^"']+)["']/) || [])[1]
    const alt = (tag.match(/alt=["']([^"']*)["']/) || [])[1] || ''
    const caption = (tag.match(/caption=["']([^"']*)["']/) || [])[1]
    if (!src) return caption || ''
    return `![${alt}](${absolutize(src)})${caption ? `\n\n*${caption}*` : ''}`
  })
  // прочие JSX-теги: оставляем текст
  out = out.replace(/<\/?[A-Za-z][^>]*>/g, '')
  // относительные ссылки -> абсолютные
  out = out.replace(/\]\((\/[^)\s]+)\)/g, (m, href) => `](${absolutize(href)})`)
  // дубли заголовков подряд (MDX-обёртки) и лишние пустые строки
  out = out
    .split('\n')
    .filter((line, i, arr) => !(line.startsWith('#') && line.trim() === (arr[i - 1] || '').trim()))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  return out
}

function toTags(value) {
  if (!value) return []
  if (Array.isArray(value)) return value.map(t => String(t).trim()).filter(Boolean)
  return String(value)
    .split(',')
    .map(t => t.trim())
    .filter(Boolean)
}

function formatDate(value) {
  if (!value) return ''
  const d = value instanceof Date ? value : new Date(value)
  return Number.isNaN(d.getTime()) ? String(value) : d.toISOString().slice(0, 10)
}

function stripQuery(str) {
  return str.replace(/^#+\s*/, '').trim()
}

async function readPage(relFile) {
  const raw = await fs.readFile(path.join(ROOT, relFile), 'utf8')
  const { data, content } = matter(raw)
  return {
    title: data.title ? stripQuery(data.title) : '',
    date: formatDate(data.date),
    description: data.description || '',
    tags: toTags(data.tags ?? data.tag),
    body: mdxToMarkdown(content)
  }
}

async function main() {
  // --- посты
  const postDirs = (await fs.readdir(path.join(ROOT, 'app', 'posts'), { withFileTypes: true }))
    .filter(d => d.isDirectory())
    .map(d => d.name)

  const posts = []
  for (const name of postDirs) {
    const page = await readPage(`app/posts/${name}/page.mdx`)
    posts.push({ ...page, route: `/posts/${name}` })
  }
  posts.sort((a, b) => new Date(b.date) - new Date(a.date))

  // --- статические страницы
  const pages = []
  for (const p of STATIC_PAGES) {
    pages.push({ ...(await readPage(p.file)), route: p.route })
  }

  // --- теги
  const tagCounts = new Map()
  for (const post of posts) {
    for (const tag of post.tags) tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1)
  }

  // --- llms.txt (индекс)
  const lines = []
  lines.push(`# ${SITE_TITLE}`, '')
  lines.push(`> ${SITE_SUMMARY}`, '')
  lines.push(
    'Сайт на русском языке: персональный профиль, выступления на конференциях, статьи и кейсы. ' +
      'Тексты постов пригодны для цитирования со ссылкой на URL материала.',
    ''
  )

  lines.push('## Страницы', '')
  lines.push(`- [Обо мне](${SITE}/): роль, экспертиза, чем могу помочь, контакты и соцсети`)
  lines.push(`- [Посты и выступления](${SITE}/posts): все материалы, ${posts.length} шт., свежие сверху`)
  const cert = pages.find(p => p.route === '/certificates')
  if (cert) lines.push(`- [${cert.title}](${SITE}/certificates): образование, курсы, сертификаты`)
  lines.push('')

  lines.push(`## Материалы (${posts.length}, по дате)`, '')
  for (const post of posts) {
    const meta = [post.date, post.description].filter(Boolean).join(' — ')
    lines.push(`- [${post.title}](${SITE}${post.route}) — ${meta}`)
  }
  lines.push('')

  if (tagCounts.size > 0) {
    lines.push('## Теги', '')
    for (const [tag, count] of [...tagCounts.entries()].sort((a, b) => b[1] - a[1])) {
      lines.push(`- [${tag}](${SITE}/tags/${encodeURIComponent(tag)}): ${count}`)
    }
    lines.push('')
  }

  lines.push('## Ссылки и контакты', '')
  for (const [name, url, desc] of EXTRA_LINKS) {
    lines.push(`- [${name}](${url}): ${desc}`)
  }
  lines.push('')

  lines.push('## Полный текст', '')
  lines.push(`- [llms-full.txt](${SITE}/llms-full.txt): весь контент сайта одним markdown-файлом`)
  lines.push('')

  await fs.writeFile(path.join(OUT, 'llms.txt'), lines.join('\n'))

  // --- llms-full.txt (весь контент)
  const full = []
  full.push(`# ${SITE_TITLE}`, '')
  full.push(`> ${SITE_SUMMARY}`, '')
  full.push(
    `Полная версия контента сайта ${SITE} для LLM-агентов. Источник: ${SITE}/llms.txt`,
    ''
  )

  for (const page of pages) {
    full.push('---', '', `## ${page.title || 'Обо мне'}`, '', `URL: ${SITE}${page.route}`, '')
    full.push(page.body, '')
  }

  full.push('---', '', '## Посты и выступления', '')
  for (const post of posts) {
    full.push('---', '', `### ${post.title}`, '')
    const meta = [`URL: ${SITE}${post.route}`]
    if (post.date) meta.push(`Дата: ${post.date}`)
    if (post.tags.length) meta.push(`Теги: ${post.tags.join(', ')}`)
    full.push(meta.join(' | '), '')
    if (post.description) full.push(`Описание: ${post.description}`, '')
    full.push(post.body, '')
  }

  await fs.writeFile(path.join(OUT, 'llms-full.txt'), full.join('\n'))

  // --- robots.txt
  const robots = [
    '# Машинночитаемый контент для LLM/агентов:',
    `#   ${SITE}/llms.txt`,
    `#   ${SITE}/llms-full.txt`,
    '',
    'User-agent: *',
    'Allow: /',
    ''
  ].join('\n')
  await fs.writeFile(path.join(OUT, 'robots.txt'), robots)

  const stat = async f => (await fs.stat(path.join(OUT, f))).size
  console.log(
    `llms.txt: ${posts.length} постов, ${tagCounts.size} тегов -> ` +
      `llms.txt ${await stat('llms.txt')} B, llms-full.txt ${await stat('llms-full.txt')} B`
  )
}

main().catch(err => {
  console.error('gen-llms failed:', err)
  process.exit(1)
})
