'use client'

import type { ReactElement } from 'react'

import { ArrowLeft, ArrowRight } from '@untitledui/icons'

import { Button } from '../buttons/Button'
import { cx } from '../utils/cx'
import { getPageItems } from './getPageItems'

export interface PaginationLabels {
    navigation: string
    next: string
    page: (page: number) => string
    previous: string
    status: (page: number, total: number) => string
}

interface PaginationProps {
    className?: string
    labels: PaginationLabels
    onPageChange: (page: number) => void
    page: number
    total: number
}

export const Pagination = ({
    className,
    labels,
    onPageChange,
    page,
    total,
}: PaginationProps): ReactElement => (
    <nav
        aria-label={labels.navigation}
        className={cx(
            'flex w-full items-center justify-between gap-3 border-t border-ui-secondary pt-4 md:pt-5',
            className
        )}>
        <div className="flex flex-1 justify-start">
            <Button
                aria-label={labels.previous}
                color="secondary"
                iconLeading={ArrowLeft}
                isDisabled={page <= 1}
                onClick={() => {
                    onPageChange(page - 1)
                }}
                size="sm">
                <span className="max-md:hidden">{labels.previous}</span>
            </Button>
        </div>

        <ul className="hidden justify-center gap-0.5 md:flex">
            {getPageItems(page, total).map(item =>
                typeof item === 'number' ? (
                    <li key={item}>
                        <button
                            aria-current={item === page ? 'page' : undefined}
                            aria-label={labels.page(item)}
                            className={cx(
                                'flex size-9 cursor-pointer items-center justify-center rounded-lg p-3 text-sm font-medium text-quaternary outline-focus-ring transition duration-100 ease-linear hover:bg-primary_hover hover:text-ui-secondary focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2',
                                item === page &&
                                    'bg-primary_hover text-ui-secondary'
                            )}
                            onClick={() => {
                                onPageChange(item)
                            }}
                            type="button">
                            {item}
                        </button>
                    </li>
                ) : (
                    <li
                        aria-hidden="true"
                        className="flex size-9 items-center justify-center text-tertiary"
                        key={item}>
                        &#8230;
                    </li>
                )
            )}
        </ul>

        <p className="text-sm text-fg-secondary md:hidden">
            {labels.status(page, total)}
        </p>

        <div className="flex flex-1 justify-end">
            <Button
                aria-label={labels.next}
                color="secondary"
                iconTrailing={ArrowRight}
                isDisabled={page >= total}
                onClick={() => {
                    onPageChange(page + 1)
                }}
                size="sm">
                <span className="max-md:hidden">{labels.next}</span>
            </Button>
        </div>
    </nav>
)
