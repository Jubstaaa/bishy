import type { MDXComponents } from 'mdx/types'

import { QueryValue } from '@/components/QueryValue'

export const PROSE =
    '[&_a]:text-accent [&_a]:underline [&_details]:border-separator [&_details]:mb-3 [&_details]:rounded-lg [&_details]:border [&_details]:px-4 [&_details]:py-3 [&_h1]:mb-6 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:mb-1 [&_li]:leading-7 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:ps-6 [&_p]:mb-4 [&_p]:leading-7 [&_summary]:cursor-pointer [&_summary]:font-medium [&_table]:border-separator [&_table]:mb-4 [&_table]:w-full [&_table]:border [&_td]:border-separator [&_td]:border [&_td]:p-2 [&_td]:align-top [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:ps-6'

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return { Param: QueryValue, ...components }
}
