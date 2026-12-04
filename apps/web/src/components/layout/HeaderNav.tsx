'use client'

import type { ReactElement } from 'react'

import { Dropdown } from '@bishy/ui/kit'
import {
    Button,
    Disclosure,
    DisclosureGroup,
    DisclosurePanel,
    Heading,
} from 'react-aria-components'

export interface HeaderMenu {
    label: string
    links: readonly { href: string; label: string }[]
}

const TRIGGER =
    'text-tertiary hover:text-ui-primary cursor-pointer text-base transition-all outline-none'

export function DesktopMenus({
    menus,
}: {
    menus: readonly HeaderMenu[]
}): ReactElement {
    return (
        <ul className="hidden items-center gap-10 lg:flex">
            {menus.map(menu => (
                <li key={menu.label}>
                    <Dropdown.Root>
                        <Button className={TRIGGER}>{menu.label}</Button>
                        <Dropdown.Popover placement="bottom start">
                            <Dropdown.Menu aria-label={menu.label}>
                                {menu.links.map(link => (
                                    <Dropdown.Item
                                        href={link.href}
                                        id={link.href}
                                        key={link.href}
                                        label={link.label}
                                        textValue={link.label}
                                    />
                                ))}
                            </Dropdown.Menu>
                        </Dropdown.Popover>
                    </Dropdown.Root>
                </li>
            ))}
        </ul>
    )
}

export function MobileMenuPanel({
    menus,
    pathname,
}: {
    menus: readonly HeaderMenu[]
    pathname: string
}): ReactElement {
    return (
        <DisclosureGroup className="flex flex-col">
            {menus.map(menu => (
                <Disclosure id={menu.label} key={menu.label}>
                    <Heading>
                        <Button
                            className="text-ui-primary flex w-full cursor-pointer items-center justify-between py-3 text-left text-lg font-medium outline-none"
                            slot="trigger">
                            {menu.label}
                            <span
                                aria-hidden
                                className="icon-[mdi--chevron-down] size-[18px] transition-transform duration-200 in-data-expanded:rotate-180"
                            />
                        </Button>
                    </Heading>
                    <DisclosurePanel className="flex flex-col gap-2 pb-3">
                        {menu.links.map(link => (
                            <a
                                className={`w-full text-base ${
                                    pathname === link.href
                                        ? 'text-ui-primary'
                                        : 'text-tertiary'
                                }`}
                                href={link.href}
                                key={link.href}>
                                {link.label}
                            </a>
                        ))}
                    </DisclosurePanel>
                </Disclosure>
            ))}
        </DisclosureGroup>
    )
}
