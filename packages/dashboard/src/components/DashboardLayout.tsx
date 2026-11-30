import type { ReactNode } from 'react'

import { AppHeader, ButtonUtility, Sidebar } from '@bishy/ui/kit'
import { Menu02 } from '@untitledui/icons'
import { useState } from 'react'
import { useLocation } from 'react-router'

import type { NavVariant } from './Navigation'

import { t } from '../copy'
import { Brand } from './Brand'
import { MobileDrawer } from './MobileDrawer'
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
        <div className="min-h-dvh bg-ui-secondary">
            <a
                className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-lg focus:bg-ui-primary focus:px-3 focus:py-2"
                href="#content">
                {t('dashboard.shell.skipToContent')}
            </a>
            <div className="fixed inset-y-0 left-0 z-20 hidden w-65 lg:block print:hidden">
                <Sidebar
                    logo={<Brand appName={appName} />}
                    navigationLabel={t('dashboard.shell.mainNavigation')}>
                    {navigation('sidebar')}
                </Sidebar>
            </div>
            <div className="flex min-h-dvh min-w-0 flex-col lg:pl-65">
                <AppHeader
                    className="h-14 px-4 lg:px-8 print:hidden"
                    leading={
                        hasBottomNavigation ? (
                            <div className="lg:hidden">
                                <Brand appName={appName} />
                            </div>
                        ) : (
                            <ButtonUtility
                                className="lg:hidden"
                                color="tertiary"
                                icon={Menu02}
                                onClick={() => {
                                    setMenuPath(pathname)
                                }}
                                tooltip={t('dashboard.shell.openMenu')}
                            />
                        )
                    }
                    trailing={
                        <>
                            <ThemeToggle />
                            {userMenu}
                        </>
                    }>
                    <div className="min-w-0">{header}</div>
                </AppHeader>
                <main
                    className={`mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 lg:px-8 ${hasBottomNavigation ? 'pb-[calc(4rem+env(safe-area-inset-bottom)+1.5rem)] lg:pb-6' : ''}`}
                    id="content">
                    {children}
                </main>
            </div>
            {hasBottomNavigation ? (
                <div className="fixed inset-x-0 bottom-0 z-20 border-t border-ui-secondary bg-ui-primary/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden print:hidden">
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
        </div>
    )
}
