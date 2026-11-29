import { useMDXComponents as themeComponents } from 'nextra-theme-blog'
import ArticleHeader from '../components/article-header'

/**
 * Собственная обёртка MDX вместо дефолтной из nextra-theme-blog:
 *   - `h1: false` во frontmatter — страница без заголовка (главная: имя уже в сайдбаре);
 *   - страницы с датой получают шапку статьи (дата, время чтения, теги) на русском.
 */
export function useMDXComponents(props) {
  const components = themeComponents(props)

  return {
    ...components,
    wrapper({ children, metadata = {} }) {
      if (metadata.h1 === false) {
        return <div className="page-body">{children}</div>
      }
      return (
        <article className="article">
          <ArticleHeader metadata={metadata} />
          <div className="article-body">{children}</div>
        </article>
      )
    }
  }
}
