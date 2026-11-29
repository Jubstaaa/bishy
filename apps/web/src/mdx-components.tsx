import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        h1: ({ children, ...props }) => (
            <h1 className="mb-6 text-3xl font-bold" {...props}>
                {children}
            </h1>
        ),
        h2: ({ children, ...props }) => (
            <h2 className="mt-8 mb-3 text-2xl font-semibold" {...props}>
                {children}
            </h2>
        ),
        p: props => <p className="mb-4 leading-7" {...props} />,
        ...components,
    }
}
