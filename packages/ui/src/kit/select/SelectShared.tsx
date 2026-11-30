'use client'

import type { ReactNode } from 'react'

import { createContext } from 'react'

import type { IconComponent } from '../utils/isReactComponent'

export interface CommonProps {
    hideRequiredIndicator?: boolean

    hint?: string

    label?: string

    placeholder?: string

    size?: 'lg' | 'md' | 'sm'

    tooltip?: string
}

export interface SelectItemType {
    icon?: IconComponent | ReactNode

    id: number | string

    isDisabled?: boolean

    label?: string

    supportingText?: string
}

export const sizes = {
    lg: {
        root: 'py-2.5 px-3.5 gap-2 *:data-icon:size-5',
        shortcut: 'pr-3',
        text: 'text-md',
        textContainer: 'gap-x-1.5',
        withIcon: '',
    },
    md: {
        root: 'py-2 px-3 gap-2 *:data-icon:size-5',
        shortcut: 'pr-2.5',
        text: 'text-md',
        textContainer: 'gap-x-1.5',
        withIcon: '',
    },
    sm: {
        root: 'py-2 pl-3 pr-2.5 gap-2 *:data-icon:size-4 *:data-icon:stroke-[2.25px]',
        shortcut: 'pr-2.5',
        text: 'text-sm',
        textContainer: 'gap-x-1.5',
        withIcon: '',
    },
}

export const SelectContext = createContext<{ size: 'lg' | 'md' | 'sm' }>({
    size: 'md',
})
