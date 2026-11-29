import nextra from 'nextra'

const withNextra = nextra({
  defaultShowCopyCode: true,
  readingTime: true
})

/** Resolve nextra's virtual `next-mdx-import-source-file` to a real provider. */
const virtualModule = {
  webpack(config) {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'next-mdx-import-source-file': 'nextra-theme-blog'
    }
    return config
  }
}

export default withNextra({
  ...virtualModule,
  // Next 16 собирает Turbopack'ом по умолчанию, а хук webpack() там игнорируется.
  // Встроенный turbopack-алиас Nextra указывает на @vercel/turbopack-next/mdx-import-source,
  // которого в Next 16 нет, — переопределяем на реальный провайдер темы.
  turbopack: {
    resolveAlias: {
      'next-mdx-import-source-file': 'nextra-theme-blog'
    }
  },
  reactStrictMode: true,
  output: 'standalone'
})