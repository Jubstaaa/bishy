import type { ReactElement } from 'react'

import { cn } from 'cn'

export interface LegalLink {
    href: string
    label: string
}

interface LegalFooterProps {
    className?: string
    legalName: string
    links: LegalLink[]
    navigationLabel: string
    rightsReserved: string
    year: number
}

export const LegalFooter = ({
    className,
    legalName,
    links,
    navigationLabel,
    rightsReserved,
    year,
}: LegalFooterProps): ReactElement => (
    <footer
        className={cn(
            'flex flex-col items-center gap-1 text-center',
            className
        )}>
        <nav aria-label={navigationLabel}>
            <ul className="flex flex-wrap justify-center gap-x-4 text-xs text-muted-foreground">
                {links.map(link => (
                    <li key={link.href}>
                        <a className="hover:underline" href={link.href}>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
        <p className="text-xs text-muted-foreground">
            {`© ${year} ${legalName} ${rightsReserved}`}
        </p>
    </footer>
)
