import type { MDXComponents } from 'mdx/types'

export const PROSE =
    'prose prose-sm prose-invert sm:prose-base prose-table:table-fixed prose-table:border prose-th:border prose-td:border max-w-none'

export const DOCUMENT_PROSE = `${PROSE} prose-h1:text-base prose-h2:text-base prose-h3:text-base prose-h4:text-base prose-h5:text-base prose-h6:text-base [&>*:first-child]:text-center [&>*:first-child]:font-bold`

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return components
}
