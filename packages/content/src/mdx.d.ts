declare module '*.mdx' {
    import type { MDXComponents } from 'mdx/types'
    import type { ComponentType } from 'react'

    export const frontmatter: {
        date?: string
        description?: string
        slug: string
        title: string
    }

    const Content: ComponentType<{ components?: MDXComponents }>
    export default Content
}
