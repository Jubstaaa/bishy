declare module '*.mdx' {
    import type { ComponentType } from 'react'

    export const frontmatter: {
        date?: string
        description?: string
        slug: string
        title: string
    }

    const Content: ComponentType
    export default Content
}
