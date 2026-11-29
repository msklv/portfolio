import path from 'node:path'
import { fileURLToPath } from 'node:url'
import nextra from 'nextra'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** Свой провайдер MDX-компонентов: обёртка страницы и шапка статьи. */
const mdxImportSource = path.join(__dirname, 'app/mdx-components.jsx')

const withNextra = nextra({
  defaultShowCopyCode: true,
  readingTime: true
})

/** Resolve nextra's virtual `next-mdx-import-source-file` to a real provider. */
const virtualModule = {
  webpack(config) {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'next-mdx-import-source-file': mdxImportSource
    }
    return config
  }
}

export default withNextra({
  ...virtualModule,
  // Next 16 собирает Turbopack'ом по умолчанию, а хук webpack() там игнорируется.
  // Встроенный turbopack-алиас Nextra указывает на @vercel/turbopack-next/mdx-import-source,
  // которого в Next 16 нет, — переопределяем на реальный провайдер.
  turbopack: {
    resolveAlias: {
      'next-mdx-import-source-file': './app/mdx-components.jsx'
    }
  },
  reactStrictMode: true,
  output: 'standalone'
})
