import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@bishy/ui/components/empty'
import { RefreshCw, TriangleAlert } from 'lucide-react'
import { ErrorBoundary } from 'react-error-boundary'

import { t } from '../copy'

export function CrashBoundary({ children }: { children: ReactNode }) {
    return (
        <ErrorBoundary FallbackComponent={CrashPage}>{children}</ErrorBoundary>
    )
}

function CrashPage() {
    return (
        <Empty className="min-h-dvh" role="alert">
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <TriangleAlert />
                </EmptyMedia>
                <EmptyTitle>{t('errors.crashTitle')}</EmptyTitle>
                <EmptyDescription>{t('errors.crash')}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <Button
                    onClick={() => {
                        window.location.reload()
                    }}
                    variant="outline">
                    <RefreshCw />
                    {t('errors.reload')}
                </Button>
            </EmptyContent>
        </Empty>
    )
}
