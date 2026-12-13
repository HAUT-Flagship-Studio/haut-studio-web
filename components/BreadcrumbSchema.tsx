const BASE_URL = 'https://hautppfstudio.com'

export interface Crumb {
  name: string
  /** Site path, e.g. '/ppf' or '/blog/some-slug'. */
  path: string
}

/**
 * BreadcrumbList for an inner page: Home, then the trail given. The names are
 * the page names a visitor sees in the header menu and the page's own heading,
 * so the markup says nothing the page does not.
 */
export function breadcrumbSchema(trail: Crumb[]) {
  const items = [{ name: 'Home', path: '/' }, ...trail]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${c.path}`,
    })),
  }
}

export default function BreadcrumbSchema({ trail }: { trail: Crumb[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(trail)) }}
    />
  )
}
