import type { MDXComponents } from 'mdx/types'
import type { ReactElement } from 'react'

import { cleanParam, type ContractQuery } from '@/lib/contractParams'

export function contractComponents(query: ContractQuery): MDXComponents {
    return {
        Param: ({ name }: { name: string }): ReactElement => (
            <>{cleanParam(query[name])}</>
        ),
    }
}
