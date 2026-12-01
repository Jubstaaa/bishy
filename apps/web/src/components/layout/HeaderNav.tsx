'use client'

import type { ReactElement } from 'react'

import { Accordion, Dropdown } from '@heroui/react'

export interface HeaderMenu {
    label: string
    links: readonly { href: string; label: string }[]
}

const TRIGGER =
    'text-default-500 hover:text-foreground cursor-pointer text-base transition-all outline-none'

export function DesktopMenus({
    menus,
}: {
    menus: readonly HeaderMenu[]
}): ReactElement {
    return (
        <ul className="hidden items-center gap-10 lg:flex">
            {menus.map(menu => (
                <li key={menu.label}>
                    <Dropdown>
                        <Dropdown.Trigger className={TRIGGER}>
                            {menu.label}
                        </Dropdown.Trigger>
                        <Dropdown.Popover>
                            <Dropdown.Menu aria-label={menu.label}>
                                {menu.links.map(link => (
                                    <Dropdown.Item
                                        href={link.href}
                                        id={link.href}
                                        key={link.href}
                                        textValue={link.label}>
                                        {link.label}
                                    </Dropdown.Item>
                                ))}
                            </Dropdown.Menu>
                        </Dropdown.Popover>
                    </Dropdown>
                </li>
            ))}
        </ul>
    )
}

export function MobileMenuPanel({
    menus,
    pathname,
    title,
}: {
    menus: readonly HeaderMenu[]
    pathname: string
    title: string
}): ReactElement {
    return (
        <>
            <p className="mb-2 border-b pb-1 text-2xl font-semibold">{title}</p>
            <Accordion hideSeparator>
                {menus.map(menu => (
                    <Accordion.Item key={menu.label}>
                        <Accordion.Heading>
                            <Accordion.Trigger className="px-0">
                                {menu.label}
                                <Accordion.Indicator>
                                    <span
                                        aria-hidden
                                        className="icon-[mdi--chevron-down] size-[18px]"
                                    />
                                </Accordion.Indicator>
                            </Accordion.Trigger>
                        </Accordion.Heading>
                        <Accordion.Panel>
                            <Accordion.Body className="flex flex-col gap-2 px-0">
                                {menu.links.map(link => (
                                    <a
                                        className={`w-full text-base ${
                                            pathname === link.href
                                                ? 'text-foreground'
                                                : 'text-default-500'
                                        }`}
                                        href={link.href}
                                        key={link.href}>
                                        {link.label}
                                    </a>
                                ))}
                            </Accordion.Body>
                        </Accordion.Panel>
                    </Accordion.Item>
                ))}
            </Accordion>
        </>
    )
}
