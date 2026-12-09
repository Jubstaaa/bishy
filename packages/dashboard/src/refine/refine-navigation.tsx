import type { ComponentType, ReactNode } from 'react'

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@bishy/ui/components/collapsible'
import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarInput,
    SidebarMenu,
} from '@bishy/ui/components/sidebar'
import { CanAccess, type TreeMenuItem, useMenu } from '@refinedev/core'
import { ChevronRight, Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { z } from 'zod'

import type { NavVariant } from '../components/navigation'

import { NavigationLink, NavigationList } from '../components/navigation'
import { t } from '../copy'

export function RefineNavigation({ variant }: { variant: NavVariant }) {
    const { menuItems, selectedKey } = useMenu()
    const [query, setQuery] = useState('')
    const navigate = useNavigate()
    if (variant === 'bottom' || !menuItems.some(isGroup))
        return (
            <NavigationList variant={variant}>
                {menuItems.map(item => (
                    <MenuLink item={item} key={item.key} variant={variant} />
                ))}
            </NavigationList>
        )
    const search = normalize(query.trim())
    const sections = search ? filterMenu(menuItems, search) : menuItems
    const clear = () => {
        setQuery('')
    }
    return (
        <>
            <div className="sticky top-0 z-10 bg-sidebar px-2 pb-1">
                <div className="relative">
                    <Search
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <SidebarInput
                        aria-label={t('dashboard.shell.searchMenu')}
                        className="h-9 pl-8"
                        onChange={event => {
                            setQuery(event.target.value)
                        }}
                        onKeyDown={event => {
                            if (event.key === 'Escape') clear()
                            if (event.key !== 'Enter') return
                            const first = sections.flatMap(leavesOf)[0]
                            if (!first?.route) return
                            clear()
                            void navigate(first.route)
                        }}
                        placeholder={t('dashboard.shell.searchMenu')}
                        type="search"
                        value={query}
                    />
                </div>
            </div>
            {sections.length === 0 ? (
                <p className="px-4 py-2 text-sm text-muted-foreground">
                    {t('dashboard.shell.noMenuResults')}
                </p>
            ) : null}
            <SidebarGroup className="py-0">
                <SidebarMenu>
                    {sections
                        .filter(item => !isGroup(item))
                        .map(item => (
                            <MenuLink
                                item={item}
                                key={item.key}
                                onNavigate={clear}
                            />
                        ))}
                </SidebarMenu>
            </SidebarGroup>
            {sections.filter(isGroup).map(group => (
                <MenuGroup
                    group={group}
                    isSearching={search !== ''}
                    key={group.key}
                    onNavigate={clear}
                    selectedKey={selectedKey}
                />
            ))}
        </>
    )
}

function ChildBadge({ item: { meta, name } }: { item: TreeMenuItem }) {
    const badge = badgeOf(meta)
    if (!badge) return null
    return (
        <CanAccess action="list" resource={name}>
            {badge}
        </CanAccess>
    )
}

function filterMenu(items: TreeMenuItem[], search: string): TreeMenuItem[] {
    return items.flatMap(item => {
        if (matches(item, search)) return [item]
        if (!isGroup(item)) return []
        const children = item.children.filter(child => matches(child, search))
        return children.length > 0 ? [{ ...item, children }] : []
    })
}

function isGroup(item: TreeMenuItem): boolean {
    return item.children.length > 0
}

function leavesOf(item: TreeMenuItem): TreeMenuItem[] {
    return isGroup(item) ? item.children : [item]
}

function matches(item: TreeMenuItem, search: string): boolean {
    return normalize(item.label ?? item.name).includes(search)
}

function MenuGroup({
    group,
    isSearching,
    onNavigate,
    selectedKey,
}: {
    group: TreeMenuItem
    isSearching: boolean
    onNavigate: () => void
    selectedKey: string | undefined
}) {
    const holdsActivePage = group.children.some(
        child => child.key === selectedKey
    )
    const [toggled, setToggled] = useState<boolean>()
    const isOpen = isSearching || (toggled ?? holdsActivePage)
    return (
        <Collapsible
            className="group/collapsible [&:not(:has([data-sidebar=menu-item]))]:hidden"
            onOpenChange={setToggled}
            open={isOpen}>
            <SidebarGroup className="py-0">
                <SidebarGroupLabel
                    asChild
                    className="h-9 w-full gap-2 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                    <CollapsibleTrigger>
                        {group.icon}
                        <span className="flex-1 text-left">
                            {group.label ?? group.name}
                        </span>
                        <span className="flex gap-1 group-data-[state=open]/collapsible:hidden">
                            {group.children.map(child => (
                                <ChildBadge item={child} key={child.key} />
                            ))}
                        </span>
                        <ChevronRight
                            aria-hidden
                            className="transition-transform group-data-[state=open]/collapsible:rotate-90"
                        />
                    </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent forceMount hidden={!isOpen}>
                    <SidebarGroupContent>
                        <SidebarMenu className="ml-3.5 w-auto border-l border-sidebar-border pl-2">
                            {group.children.map(child => (
                                <MenuLink
                                    item={child}
                                    key={child.key}
                                    onNavigate={onNavigate}
                                />
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </CollapsibleContent>
            </SidebarGroup>
        </Collapsible>
    )
}

function MenuLink({
    item: { icon, label, meta, name, route },
    onNavigate,
    variant = 'sidebar',
}: {
    item: TreeMenuItem
    onNavigate?: () => void
    variant?: NavVariant
}) {
    return (
        <CanAccess action="list" resource={name}>
            <NavigationLink
                item={{
                    badge: badgeOf(meta),
                    icon,
                    label: label ?? name,
                    to: route ?? '/',
                }}
                onNavigate={onNavigate}
                variant={variant}
            />
        </CanAccess>
    )
}

function normalize(text: string): string {
    return text
        .toLocaleLowerCase('tr')
        .normalize('NFD')
        .replaceAll(/\p{M}/gu, '')
        .replaceAll('ı', 'i')
}

const badgeMetaSchema = z.object({
    badge: z.custom<ComponentType>(value => typeof value === 'function'),
})

function badgeOf(meta: unknown): ReactNode {
    const parsed = badgeMetaSchema.safeParse(meta)
    if (!parsed.success) return null
    const Badge = parsed.data.badge
    return <Badge />
}
