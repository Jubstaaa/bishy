import type { ReactNode } from 'react'

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from '@bishy/ui/components/sheet'

import { t } from '../copy'
import { Brand } from './Brand'

export function MobileDrawer({
    appName,
    children,
    isOpen,
    onOpenChange,
}: {
    appName: string
    children: ReactNode
    isOpen: boolean
    onOpenChange: (isOpen: boolean) => void
}) {
    return (
        <Sheet onOpenChange={onOpenChange} open={isOpen}>
            <SheetContent
                aria-describedby={undefined}
                className="w-65 gap-2 bg-sidebar p-3"
                closeLabel={t('dashboard.shell.closeMenu')}
                side="left">
                <SheetHeader className="p-2">
                    <SheetTitle className="sr-only">
                        {t('dashboard.shell.mainNavigation')}
                    </SheetTitle>
                    <Brand appName={appName} />
                </SheetHeader>
                <nav
                    aria-label={t('dashboard.shell.mainNavigation')}
                    className="flex-1 overflow-y-auto">
                    {children}
                </nav>
            </SheetContent>
        </Sheet>
    )
}
