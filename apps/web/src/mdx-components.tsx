import type { MDXComponents } from 'mdx/types'

import { QueryValue } from '@/components/QueryValue'

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        a: ({ children, ...props }) => (
            <a className="text-accent underline" {...props}>
                {children}
            </a>
        ),
        details: props => (
            <details
                className="border-separator mb-3 rounded-lg border px-4 py-3"
                {...props}
            />
        ),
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
        h3: ({ children, ...props }) => (
            <h3 className="mt-6 mb-2 text-xl font-semibold" {...props}>
                {children}
            </h3>
        ),
        li: props => <li className="mb-1 leading-7" {...props} />,
        ol: props => <ol className="mb-4 list-decimal ps-6" {...props} />,
        p: props => (
            <p
                className="mb-4 leading-7 [contain-intrinsic-size:auto_6rem] [content-visibility:auto]"
                {...props}
            />
        ),
        Param: QueryValue,
        summary: props => (
            <summary className="cursor-pointer font-medium" {...props} />
        ),
        table: props => (
            <div className="mb-4 overflow-x-auto">
                <table className="border-separator w-full border" {...props} />
            </div>
        ),
        td: props => (
            <td className="border-separator border p-2 align-top" {...props} />
        ),
        th: props => (
            <th className="border-separator border p-2 text-start" {...props} />
        ),
        ul: props => <ul className="mb-4 list-disc ps-6" {...props} />,
        ...components,
    }
}
