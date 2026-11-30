'use client'

import type { ReactElement } from 'react'
import type {
    ComboBoxProps as AriaComboBoxProps,
    ListBoxProps as AriaListBoxProps,
} from 'react-aria-components'

import { SearchLg } from '@untitledui/icons'
import { useRef } from 'react'
import {
    ComboBox as AriaComboBox,
    Group as AriaGroup,
    Input as AriaInput,
    ListBox as AriaListBox,
} from 'react-aria-components'

import type { IconComponent } from '../utils/isReactComponent'

import { HintText } from '../input/HintText'
import { Label } from '../input/Label'
import { cx } from '../utils/cx'
import { Popover } from './Popover'
import {
    type CommonProps,
    SelectContext,
    type SelectItemType,
    sizes,
} from './SelectShared'

interface ComboBoxProps
    extends
        CommonProps,
        Omit<AriaComboBoxProps<SelectItemType>, 'children' | 'items'> {
    children: AriaListBoxProps<SelectItemType>['children']
    icon?: IconComponent
    items?: SelectItemType[]
    popoverClassName?: string
}

export const ComboBox = ({
    children,
    hideRequiredIndicator,
    hint,
    icon: Icon = SearchLg,
    items,
    label,
    menuTrigger = 'focus',
    placeholder,
    popoverClassName,
    size = 'md',
    tooltip,
    ...props
}: ComboBoxProps): ReactElement => {
    const triggerRef = useRef<HTMLDivElement>(null)

    return (
        <SelectContext.Provider value={{ size }}>
            <AriaComboBox menuTrigger={menuTrigger} {...props}>
                {state => (
                    <div className="flex flex-col gap-1.5">
                        {label && (
                            <Label
                                isInvalid={state.isInvalid}
                                isRequired={
                                    !hideRequiredIndicator && state.isRequired
                                }
                                tooltip={tooltip}>
                                {label}
                            </Label>
                        )}
                        <AriaGroup
                            className={({
                                isDisabled,
                                isFocusWithin,
                                isInvalid,
                            }) =>
                                cx(
                                    'relative flex w-full items-center gap-2 rounded-lg bg-ui-primary shadow-xs ring-1 ring-ui-primary outline-hidden transition-shadow duration-100 ease-linear ring-inset',
                                    isDisabled &&
                                        'cursor-not-allowed opacity-50',
                                    isFocusWithin && 'ring-2 ring-brand',
                                    isInvalid && 'ring-error_subtle',
                                    isInvalid &&
                                        isFocusWithin &&
                                        'ring-2 ring-error',
                                    '*:data-icon:shrink-0 *:data-icon:text-fg-quaternary',
                                    sizes[size].root
                                )
                            }
                            ref={triggerRef}>
                            <Icon
                                aria-hidden="true"
                                className="pointer-events-none"
                                data-icon
                            />
                            <AriaInput
                                className={cx(
                                    'w-full appearance-none bg-transparent text-ui-primary placeholder:text-placeholder focus:outline-hidden disabled:cursor-not-allowed',
                                    sizes[size].text
                                )}
                                placeholder={placeholder}
                            />
                        </AriaGroup>
                        <Popover
                            className={popoverClassName}
                            size={size}
                            triggerRef={triggerRef}>
                            <AriaListBox
                                className="size-full outline-hidden"
                                items={items}>
                                {children}
                            </AriaListBox>
                        </Popover>
                        {hint && (
                            <HintText
                                className={cx(size === 'sm' && 'text-xs')}
                                isInvalid={state.isInvalid}>
                                {hint}
                            </HintText>
                        )}
                    </div>
                )}
            </AriaComboBox>
        </SelectContext.Provider>
    )
}
