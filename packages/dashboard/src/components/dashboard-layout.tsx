import type { CSSProperties, ReactNode } from 'react'

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarHeader,
    SidebarProvider,
} from '@bishy/ui/components/sidebar'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router'

import type { NavVariant } from './navigation'

import { t } from '../copy'
import { Brand } from './brand'
import { IconButton } from './icon-button'
import { MobileDrawer } from './mobile-drawer'
import { PreferenceToggles } from './preference-toggles'

export interface DashboardLayoutProps {
    appName: string
    children: ReactNode
    header?: ReactNode
    mobileNavigation?: 'bottom' | 'drawer'
    navigation: (variant: NavVariant) => ReactNode
    userMenu: ReactNode
}

const SIDEBAR_WIDTH = { '--sidebar-width': '16.25rem' } as CSSProperties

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
        <SidebarProvider
            className="block min-h-dvh bg-muted/40"
            style={SIDEBAR_WIDTH}>
            <a
                className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-lg focus:bg-background focus:px-3 focus:py-2"
                href="#content">
                {t('dashboard.shell.skipToContent')}
            </a>
            <aside className="fixed inset-y-0 left-0 z-20 hidden lg:block print:hidden">
                <Sidebar className="h-dvh border-r" collapsible="none">
                    <SidebarHeader className="px-4 py-5">
                        <Brand appName={appName} />
                    </SidebarHeader>
                    <SidebarContent>
                        <nav aria-label={t('dashboard.shell.mainNavigation')}>
                            <SidebarGroup>{navigation('sidebar')}</SidebarGroup>
                        </nav>
                    </SidebarContent>
                </Sidebar>
            </aside>
            <div className="flex min-h-dvh min-w-0 flex-col lg:pl-(--sidebar-width)">
                <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur lg:px-8 print:hidden">
                    {hasBottomNavigation ? (
                        <div className="lg:hidden">
                            <Brand appName={appName} />
                        </div>
                    ) : (
                        <IconButton
                            className="lg:hidden"
                            icon={Menu}
                            label={t('dashboard.shell.openMenu')}
                            onClick={() => {
                                setMenuPath(pathname)
                            }}
                        />
                    )}
                    <div className="min-w-0 flex-1">{header}</div>
                    <div className="flex items-center gap-1">
                        <PreferenceToggles />
                        {userMenu}
                    </div>
                </header>
                <main
                    className={`mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 lg:px-8 ${hasBottomNavigation ? 'pb-[calc(4rem+env(safe-area-inset-bottom)+1.5rem)] lg:pb-6' : ''}`}
                    id="content">
                    {children}
                </main>
            </div>
            {hasBottomNavigation ? (
                <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden print:hidden">
                    {navigation('bottom')}
                </div>
            ) : (
                <MobileDrawer
                    appName={appName}
                    isOpen={menuPath === pathname}
                    onOpenChange={open => {
                        setMenuPath(open ? pathname : undefined)
                    }}>
                    {navigation('sidebar')}
                </MobileDrawer>
            )}
        </SidebarProvider>
    )
}
