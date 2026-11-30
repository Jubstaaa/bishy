import type { ReactNode } from 'react'

import { Button, Drawer } from '@heroui/react'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { RouterProvider } from 'react-aria-components'
import { useLocation, useNavigate } from 'react-router'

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
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const [menuPath, setMenuPath] = useState<string>()
    const isMenuOpen = menuPath === pathname
    const hasBottomNavigation = mobileNavigation === 'bottom'
    return (
        <RouterProvider
            navigate={to => {
                void navigate(to)
            }}>
            <div className="min-h-dvh bg-background text-foreground lg:grid lg:grid-cols-[var(--sidebar-width)_1fr]">
                <a
                    className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2"
                    href="#content">
                    {t('dashboard.shell.skipToContent')}
                </a>
                <aside className="sticky top-0 hidden h-dvh flex-col gap-6 border-r border-separator bg-surface p-4 lg:flex">
                    <p className="px-3 text-lg font-semibold">{appName}</p>
                    {navigation('sidebar')}
                </aside>
                <div className="flex min-w-0 flex-col">
                    <header className="sticky top-0 z-10 flex h-[var(--header-height)] items-center gap-3 border-b border-separator bg-background/95 px-4 backdrop-blur lg:px-8">
                        {hasBottomNavigation ? (
                            <p className="text-lg font-semibold lg:hidden">
                                {appName}
                            </p>
                        ) : (
                            <Button
                                aria-label={t('dashboard.shell.openMenu')}
                                className="lg:hidden"
                                isIconOnly
                                onPress={() => {
                                    setMenuPath(pathname)
                                }}
                                variant="ghost">
                                <Menu size={20} />
                            </Button>
                        )}
                        <div className="min-w-0 flex-1">{header}</div>
                        <ThemeToggle />
                        {userMenu}
                    </header>
                    <main
                        className={`flex flex-1 flex-col gap-6 px-4 py-6 lg:px-8 ${hasBottomNavigation ? 'pb-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom)+1.5rem)] lg:pb-6' : ''}`}
                        id="content">
                        {children}
                    </main>
                </div>
            </div>
            {hasBottomNavigation ? (
                <div className="fixed inset-x-0 bottom-0 z-20 border-t border-separator bg-surface/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
                    {navigation('bottom')}
                </div>
            ) : (
                <Drawer.Backdrop
                    isOpen={isMenuOpen}
                    onOpenChange={open => {
                        setMenuPath(open ? pathname : undefined)
                    }}>
                    <Drawer.Content placement="left">
                        <Drawer.Dialog aria-label={appName}>
                            <Drawer.CloseTrigger
                                aria-label={t('dashboard.shell.closeMenu')}
                            />
                            <Drawer.Header>
                                <Drawer.Heading>{appName}</Drawer.Heading>
                            </Drawer.Header>
                            <Drawer.Body>{navigation('sidebar')}</Drawer.Body>
                        </Drawer.Dialog>
                    </Drawer.Content>
                </Drawer.Backdrop>
            )}
        </RouterProvider>
    )
}
