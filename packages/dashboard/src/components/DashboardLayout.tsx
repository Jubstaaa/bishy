import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@bishy/ui/components/sheet'
import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarProvider,
} from '@bishy/ui/components/sidebar'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router'

import type { NavVariant } from './Navigation'

import { t } from '../copy'
import { ThemeToggle } from './ThemeToggle'

export interface DashboardLayoutProps {
    appName: string
    children: ReactNode
    header?: ReactNode
    mobileNavigation?: 'bottom' | 'drawer'
    navigation: (variant: NavVariant) => ReactNode
    userMenu: ReactNode
}

export function DashboardLayout({
    appName,
    children,
    header,
    mobileNavigation = 'drawer',
    navigation,
    userMenu,
}: DashboardLayoutProps) {
    const { pathname } = useLocation()
    const [menuPath, setMenuPath] = useState<string>()
    const hasBottomNavigation = mobileNavigation === 'bottom'
    return (
        <SidebarProvider className="min-h-dvh">
            <a
                className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-lg focus:bg-card focus:px-3 focus:py-2"
                href="#content">
                {t('dashboard.shell.skipToContent')}
            </a>
            <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 border-r border-sidebar-border lg:block print:hidden">
                <Sidebar className="w-full" collapsible="none">
                    <SidebarHeader>
                        <Brand appName={appName} />
                    </SidebarHeader>
                    <SidebarContent>{navigation('sidebar')}</SidebarContent>
                </Sidebar>
            </aside>
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-10 flex h-14 print:hidden items-center gap-2 border-b bg-background/85 px-4 backdrop-blur lg:px-8">
                    {hasBottomNavigation ? (
                        <div className="lg:hidden">
                            <Brand appName={appName} />
                        </div>
                    ) : (
                        <Button
                            aria-label={t('dashboard.shell.openMenu')}
                            className="lg:hidden"
                            onClick={() => {
                                setMenuPath(pathname)
                            }}
                            size="icon"
                            variant="ghost">
                            <Menu />
                        </Button>
                    )}
                    <div className="min-w-0 flex-1">{header}</div>
                    <ThemeToggle />
                    {userMenu}
                </header>
                <main
                    className={`mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 lg:px-8 ${hasBottomNavigation ? 'pb-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom)+1.5rem)] lg:pb-6' : ''}`}
                    id="content">
                    {children}
                </main>
            </div>
            {hasBottomNavigation ? (
                <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-card/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden print:hidden">
                    {navigation('bottom')}
                </div>
            ) : (
                <Sheet
                    onOpenChange={open => {
                        setMenuPath(open ? pathname : undefined)
                    }}
                    open={menuPath === pathname}>
                    <SheetContent
                        className="w-60 gap-0 bg-sidebar p-0"
                        showCloseButton={false}
                        side="left">
                        <SheetHeader className="flex-row items-center justify-between border-b p-4">
                            <SheetTitle className="text-base font-semibold">
                                {appName}
                            </SheetTitle>
                            <SheetDescription className="sr-only">
                                {t('dashboard.shell.mainNavigation')}
                            </SheetDescription>
                            <SheetClose asChild>
                                <Button
                                    aria-label={t('dashboard.shell.closeMenu')}
                                    size="icon-sm"
                                    variant="ghost">
                                    <X />
                                </Button>
                            </SheetClose>
                        </SheetHeader>
                        <div className="p-2">{navigation('sidebar')}</div>
                    </SheetContent>
                </Sheet>
            )}
        </SidebarProvider>
    )
}

function Brand({ appName }: { appName: string }) {
    return (
        <p className="flex items-center gap-2 text-base font-semibold">
            <span
                aria-hidden="true"
                className="grid size-7 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                {appName.charAt(0)}
            </span>
            {appName}
        </p>
    )
}
