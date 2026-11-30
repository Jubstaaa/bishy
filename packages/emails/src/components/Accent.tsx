import type { ReactElement, ReactNode } from 'react'

import { color } from '../brand'

export function Accent({ children }: { children: ReactNode }): ReactElement {
    return <span style={{ color: color.brandText }}>{children}</span>
}
