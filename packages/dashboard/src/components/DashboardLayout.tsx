import { Button, Drawer } from '@heroui/react'
import { useGo } from '@refinedev/core'
import { Menu } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { RouterProvider } from 'react-aria-components'

import { t } from '../copy'
import { Breadcrumb } from './Breadcrumb'
import { Navigation } from './Navigation'
import { ThemeToggle } from './ThemeToggle'
import { UserMenu } from './UserMenu'

export function DashboardLayout({
    appName,
    children,
}: {
    appName: string
    children: ReactNode
}) {
    const go = useGo()
    const [isMenuOpen, setMenuOpen] = useState(false)
    return (
        <RouterProvider
            navigate={to => {
                go({ to, type: 'push' })
            }}>
            <div className="min-h-dvh bg-background text-foreground lg:grid lg:grid-cols-[var(--sidebar-width)_1fr]">
                <a
                    className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2"
                    href="#content">
                    {t('dashboard.shell.skipToContent')}
                </a>
                <aside className="sticky top-0 hidden h-dvh flex-col gap-6 border-r border-separator bg-surface p-4 lg:flex">
                    <p className="px-3 text-lg font-semibold">{appName}</p>
                    <Navigation />
                </aside>
                <div className="flex min-w-0 flex-col">
                    <header className="sticky top-0 z-10 flex h-[var(--header-height)] items-center gap-3 border-b border-separator bg-background px-4 lg:px-8">
                        <Button
                            aria-label={t('dashboard.shell.openMenu')}
                            className="lg:hidden"
                            isIconOnly
                            onPress={() => {
                                setMenuOpen(true)
                            }}
                            variant="ghost">
                            <Menu size={20} />
                        </Button>
                        <div className="min-w-0 flex-1">
                            <Breadcrumb />
                        </div>
                        <ThemeToggle />
                        <UserMenu />
                    </header>
                    <main
                        className="flex flex-1 flex-col gap-6 px-4 py-6 lg:px-8"
                        id="content">
                        {children}
                    </main>
                </div>
            </div>
            <Drawer.Backdrop isOpen={isMenuOpen} onOpenChange={setMenuOpen}>
                <Drawer.Content placement="left">
                    <Drawer.Dialog aria-label={appName}>
                        <Drawer.CloseTrigger
                            aria-label={t('dashboard.shell.closeMenu')}
                        />
                        <Drawer.Header>
                            <Drawer.Heading>{appName}</Drawer.Heading>
                        </Drawer.Header>
                        <Drawer.Body>
                            <Navigation
                                onNavigate={() => {
                                    setMenuOpen(false)
                                }}
                            />
                        </Drawer.Body>
                    </Drawer.Dialog>
                </Drawer.Content>
            </Drawer.Backdrop>
        </RouterProvider>
    )
}
