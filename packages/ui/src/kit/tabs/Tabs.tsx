'use client'

import type { ComponentPropsWithRef, ReactElement, ReactNode } from 'react'
import type {
    TabListProps as AriaTabListProps,
    TabProps as AriaTabProps,
    TabRenderProps as AriaTabRenderProps,
} from 'react-aria-components'

import { createContext, useContext } from 'react'
import {
    Tab as AriaTab,
    TabList as AriaTabList,
    TabPanel as AriaTabPanel,
    Tabs as AriaTabs,
} from 'react-aria-components'

import type { IconComponent } from '../utils/isReactComponent'

import { Badge } from '../badges/Badges'
import { cx } from '../utils/cx'
import { isReactComponent } from '../utils/isReactComponent'

type TabSize = 'md' | 'sm'
type TabType = 'button-brand' | 'button-gray' | 'underline'

const FOCUS = 'outline-focus-ring'
const ICON = '*:data-icon:text-fg-quaternary'
const ACTIVE_ICON = '*:data-icon:text-fg-secondary_hover'

const getTabStyles = ({
    isFocusVisible,
    isHovered,
    isSelected,
}: AriaTabRenderProps): Record<TabType, string> => {
    const isActive = isSelected || isHovered

    return {
        'button-brand': cx(
            FOCUS,
            ICON,
            isFocusVisible && 'outline-2 -outline-offset-2',
            isActive &&
                'bg-brand-primary_alt text-brand-secondary *:data-icon:text-fg-brand-secondary_hover'
        ),
        'button-gray': cx(
            FOCUS,
            ICON,
            isFocusVisible && 'outline-2 -outline-offset-2',
            isActive && cx('bg-primary_hover text-ui-secondary', ACTIVE_ICON)
        ),
        'underline': cx(
            FOCUS,
            ICON,
            'rounded-none border-b-2 border-transparent',
            isFocusVisible && 'outline-2 -outline-offset-2',
            isActive &&
                'border-fg-brand-primary_alt text-brand-secondary *:data-icon:text-fg-brand-secondary_hover'
        ),
    }
}

const sizeStyles: Record<TabSize, Record<'base' | TabType, string>> = {
    md: {
        'base': 'text-md font-semibold gap-1.5 *:data-icon:size-5',
        'button-brand': 'py-2.5 px-2.5',
        'button-gray': 'py-2.5 px-2.5',
        'underline': 'px-0.5 pb-2.5 pt-0',
    },
    sm: {
        'base': 'text-sm font-semibold gap-1 *:data-icon:size-4',
        'button-brand': 'py-2 px-2.5',
        'button-gray': 'py-2 px-2.5',
        'underline': 'px-0.5 pb-2.5 pt-0',
    },
}

const listStyles = (type: TabType, fullWidth?: boolean): string =>
    cx(
        'group flex',
        type === 'underline'
            ? cx(
                  'relative gap-3 before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-border-secondary',
                  fullWidth && 'w-full gap-4'
              )
            : 'gap-1'
    )

interface TabListContextValue {
    fullWidth?: boolean
    size: TabSize
    type: TabType
}

const TabListContext = createContext<TabListContextValue>({
    size: 'sm',
    type: 'button-brand',
})

interface TabListProps<T extends object> extends AriaTabListProps<T> {
    fullWidth?: boolean
    size?: TabSize
    type?: TabType
}

export const TabList = <T extends object>({
    className,
    fullWidth,
    size = 'sm',
    type = 'button-brand',
    ...props
}: TabListProps<T>): ReactElement => (
    <TabListContext.Provider value={{ fullWidth, size, type }}>
        <AriaTabList
            {...props}
            className={state =>
                cx(
                    listStyles(type, fullWidth),
                    typeof className === 'function'
                        ? className(state)
                        : className
                )
            }
        />
    </TabListContext.Provider>
)

export const TabPanel = ({
    className,
    ...props
}: ComponentPropsWithRef<typeof AriaTabPanel>): ReactElement => (
    <AriaTabPanel
        {...props}
        className={state =>
            cx(
                'outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2',
                typeof className === 'function' ? className(state) : className
            )
        }
    />
)

interface TabProps extends Omit<AriaTabProps, 'children'> {
    badge?: number | string
    children: ((props: AriaTabRenderProps) => ReactNode) | ReactNode
    icon?: IconComponent
}

export const Tab = ({
    badge,
    children,
    className,
    icon: Icon,
    ...props
}: TabProps): ReactElement => {
    const { fullWidth, size, type } = useContext(TabListContext)
    const isBrandBadge = type !== 'button-gray'

    return (
        <AriaTab
            {...props}
            className={state =>
                cx(
                    'z-10 flex h-max cursor-pointer items-center justify-center gap-2 rounded-md whitespace-nowrap text-quaternary transition duration-100 ease-linear',
                    fullWidth && 'w-full flex-1',
                    sizeStyles[size].base,
                    sizeStyles[size][type],
                    getTabStyles(state)[type],
                    typeof className === 'function'
                        ? className(state)
                        : className
                )
            }>
            {state => (
                <>
                    {isReactComponent(Icon) && (
                        <Icon className="transition-inherit-all" data-icon />
                    )}
                    <span className="flex items-center gap-1.5 px-0.5">
                        {typeof children === 'function'
                            ? children(state)
                            : children}
                        {badge !== undefined && (
                            <Badge
                                className={cx(
                                    'hidden transition-inherit-all md:flex',
                                    size === 'sm' && '-my-px'
                                )}
                                color={
                                    isBrandBadge &&
                                    (state.isHovered || state.isSelected)
                                        ? 'brand'
                                        : 'gray'
                                }
                                size="sm"
                                type={isBrandBadge ? 'pill-color' : 'modern'}>
                                {badge}
                            </Badge>
                        )}
                    </span>
                </>
            )}
        </AriaTab>
    )
}

export const Tabs = ({
    className,
    ...props
}: ComponentPropsWithRef<typeof AriaTabs>): ReactElement => (
    <AriaTabs
        keyboardActivation="manual"
        {...props}
        className={state =>
            cx(
                'flex w-full flex-col',
                typeof className === 'function' ? className(state) : className
            )
        }
    />
)

Tabs.Panel = TabPanel
Tabs.List = TabList
Tabs.Item = Tab
