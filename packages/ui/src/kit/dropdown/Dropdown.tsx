'use client'

import type { ReactElement } from 'react'
import type { RefAttributes } from 'react'
import type {
    ButtonProps as AriaButtonProps,
    MenuItemProps as AriaMenuItemProps,
    MenuProps as AriaMenuProps,
    PopoverProps as AriaPopoverProps,
    SeparatorProps as AriaSeparatorProps,
    MenuItemRenderProps,
} from 'react-aria-components'

import { Check, ChevronRight, DotsVertical } from '@untitledui/icons'
import {
    Button as AriaButton,
    Header as AriaHeader,
    Menu as AriaMenu,
    MenuItem as AriaMenuItem,
    MenuSection as AriaMenuSection,
    MenuTrigger as AriaMenuTrigger,
    Popover as AriaPopover,
    Separator as AriaSeparator,
} from 'react-aria-components'

import type { IconComponent } from '../utils/isReactComponent'

import { CheckboxBase } from '../checkbox/Checkbox'
import { RadioButtonBase } from '../radio-buttons/RadioButtons'
import { cx } from '../utils/cx'

interface DropdownItemProps extends AriaMenuItemProps {
    addon?: string
    icon?: IconComponent
    label?: string
    selectionIndicator?: SelectionIndicatorType
    unstyled?: boolean
}

interface SelectionIndicatorProps {
    className: string
    state: MenuItemRenderProps
    type: SelectionIndicatorType
}

type SelectionIndicatorType = 'checkbox' | 'checkmark' | 'radio'

const SelectionIndicator = ({
    className,
    state,
    type,
}: SelectionIndicatorProps): ReactElement => {
    if (type === 'checkbox') {
        return (
            <CheckboxBase
                className={cx('shrink-0', className)}
                isIndeterminate={state.isSelected && state.hasSubmenu}
                isSelected={state.isSelected && !state.hasSubmenu}
                size="sm"
            />
        )
    }

    if (type === 'radio') {
        return (
            <RadioButtonBase
                className={cx('shrink-0', className)}
                isSelected={state.isSelected}
            />
        )
    }

    return (
        <Check
            aria-hidden="true"
            className={cx(
                'size-4 shrink-0 stroke-[2.25px] text-fg-brand-primary',
                !state.isSelected && 'invisible',
                className
            )}
        />
    )
}

const DropdownItem = ({
    addon,
    children,
    icon: Icon,
    label,
    selectionIndicator = 'checkmark',
    unstyled,
    ...props
}: DropdownItemProps): ReactElement => {
    if (unstyled) {
        return <AriaMenuItem id={label} textValue={label} {...props} />
    }

    return (
        <AriaMenuItem
            {...props}
            className={state =>
                cx(
                    'group block cursor-pointer px-1.5 py-px outline-hidden',
                    state.isDisabled && 'cursor-not-allowed opacity-50',
                    typeof props.className === 'function'
                        ? props.className(state)
                        : props.className
                )
            }>
            {state => (
                <div
                    className={cx(
                        'relative flex items-center rounded-md px-2.5 py-2 outline-focus-ring transition duration-100 ease-linear',
                        !state.isDisabled && 'group-hover:bg-primary_hover',
                        state.isFocused && 'bg-primary_hover',
                        state.isFocusVisible && 'outline-2 -outline-offset-2',
                        state.hasSubmenu && 'pr-1.5'
                    )}>
                    {state.selectionMode !== 'none' && !Icon && (
                        <SelectionIndicator
                            className="mr-2"
                            state={state}
                            type={selectionIndicator}
                        />
                    )}
                    {Icon && (
                        <Icon
                            aria-hidden="true"
                            className="mr-2 size-4 shrink-0 stroke-[2.25px] text-fg-quaternary"
                        />
                    )}
                    <span
                        className={cx(
                            'grow truncate text-sm font-semibold text-ui-secondary',
                            state.isFocused && 'text-secondary_hover'
                        )}>
                        {label ??
                            (typeof children === 'function'
                                ? children(state)
                                : children)}
                    </span>
                    {addon && (
                        <span className="ml-1 shrink-0 pr-1 text-xs font-medium text-quaternary">
                            {addon}
                        </span>
                    )}
                    {state.selectionMode !== 'none' && Icon && (
                        <SelectionIndicator
                            className="ml-1"
                            state={state}
                            type={selectionIndicator}
                        />
                    )}
                    {state.hasSubmenu && (
                        <ChevronRight
                            aria-hidden="true"
                            className="ml-auto size-4 shrink-0 stroke-[2.25px] text-fg-quaternary"
                        />
                    )}
                </div>
            )}
        </AriaMenuItem>
    )
}

type DropdownMenuProps<T extends object> = AriaMenuProps<T>

const DropdownMenu = <T extends object>(
    props: DropdownMenuProps<T>
): ReactElement => {
    return (
        <AriaMenu
            {...props}
            className={state =>
                cx(
                    'h-min overflow-y-auto py-1 outline-hidden select-none',
                    typeof props.className === 'function'
                        ? props.className(state)
                        : props.className
                )
            }
        />
    )
}

type DropdownPopoverProps = AriaPopoverProps

const DropdownPopover = (props: DropdownPopoverProps): ReactElement => {
    return (
        <AriaPopover
            placement="bottom right"
            {...props}
            className={state =>
                cx(
                    'w-62 origin-(--trigger-anchor-point) overflow-auto rounded-lg bg-ui-primary shadow-lg ring-1 ring-secondary_alt will-change-transform',
                    state.isEntering &&
                        'duration-150 ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5',
                    state.isExiting &&
                        'duration-100 ease-in animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5',
                    typeof props.className === 'function'
                        ? props.className(state)
                        : props.className
                )
            }>
            {props.children}
        </AriaPopover>
    )
}

const DropdownSeparator = (props: AriaSeparatorProps): ReactElement => {
    return (
        <AriaSeparator
            {...props}
            className={cx(
                'my-1 h-px w-full bg-border-secondary',
                props.className
            )}
        />
    )
}

const DropdownDotsButton = (
    props: AriaButtonProps &
        RefAttributes<HTMLButtonElement> & { 'aria-label': string }
): ReactElement => {
    return (
        <AriaButton
            {...props}
            className={state =>
                cx(
                    'cursor-pointer rounded-md text-fg-quaternary outline-focus-ring transition duration-100 ease-linear',
                    (state.isPressed || state.isHovered) &&
                        'text-fg-quaternary_hover',
                    (state.isPressed || state.isFocusVisible) &&
                        'outline-2 outline-offset-2',
                    typeof props.className === 'function'
                        ? props.className(state)
                        : props.className
                )
            }>
            <DotsVertical className="size-5 transition-inherit-all" />
        </AriaButton>
    )
}

export const Dropdown = {
    DotsButton: DropdownDotsButton,
    Item: DropdownItem,
    Menu: DropdownMenu,
    Popover: DropdownPopover,
    Root: AriaMenuTrigger,
    Section: AriaMenuSection,
    SectionHeader: AriaHeader,
    Separator: DropdownSeparator,
}
