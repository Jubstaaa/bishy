'use client'

import type { ReactNode, Ref, RefAttributes } from 'react'
import type { SelectProps as AriaSelectProps } from 'react-aria-components'

import { ChevronDown } from '@untitledui/icons'
import { isValidElement } from 'react'
import {
    Button as AriaButton,
    ListBox as AriaListBox,
    Select as AriaSelect,
    SelectValue as AriaSelectValue,
} from 'react-aria-components'

import type { IconComponent } from '../utils/isReactComponent'

import { HintText } from '../input/HintText'
import { Label } from '../input/Label'
import { cx } from '../utils/cx'
import { isReactComponent } from '../utils/isReactComponent'
import { ComboBox } from './Combobox'
import { Popover } from './Popover'
import { SelectItem } from './SelectItem'
import {
    type CommonProps,
    SelectContext,
    type SelectItemType,
    sizes,
} from './SelectShared'

export interface SelectProps
    extends
        CommonProps,
        Omit<AriaSelectProps<SelectItemType>, 'children' | 'items'>,
        RefAttributes<HTMLDivElement> {
    children: ((item: SelectItemType) => ReactNode) | ReactNode

    icon?: IconComponent | ReactNode

    items?: SelectItemType[]

    popoverClassName?: string
}

interface SelectValueProps {
    icon?: IconComponent | ReactNode

    isDisabled: boolean

    isFocused: boolean

    isInvalid: boolean

    isOpen: boolean

    placeholder?: string

    ref?: Ref<HTMLButtonElement>

    size: 'lg' | 'md' | 'sm'
}

const SelectValue = ({
    icon,
    isDisabled,
    isFocused,
    isInvalid,
    isOpen,
    placeholder,
    ref,
    size,
}: SelectValueProps) => {
    return (
        <AriaButton
            className={cx(
                'relative flex w-full cursor-pointer items-center rounded-lg bg-ui-primary shadow-xs ring-1 ring-ui-primary outline-hidden transition duration-100 ease-linear ring-inset',
                (isFocused || isOpen) && 'ring-2 ring-brand',
                isDisabled && 'cursor-not-allowed opacity-50',
                isInvalid && 'ring-error_subtle',
                isInvalid && (isFocused || isOpen) && 'ring-2 ring-error'
            )}
            ref={ref}>
            <AriaSelectValue<SelectItemType>
                className={state =>
                    cx(
                        'flex h-max w-full items-center justify-start truncate text-left align-middle',

                        sizes[size].root,

                        (state.selectedItems[0]?.icon ?? icon) &&
                            sizes[size].withIcon,

                        '*:data-icon:shrink-0 *:data-icon:text-fg-quaternary'
                    )
                }>
                {state => {
                    const selectedItem = state.selectedItems[0]
                    const Icon = selectedItem?.icon ?? icon

                    return (
                        <>
                            {isReactComponent(Icon) ? (
                                <Icon aria-hidden="true" data-icon />
                            ) : isValidElement(Icon) ? (
                                Icon
                            ) : null}

                            {selectedItem ? (
                                <section
                                    className={cx(
                                        'flex w-full truncate',
                                        sizes[size].textContainer
                                    )}>
                                    <p
                                        className={cx(
                                            'truncate font-medium text-ui-primary',
                                            sizes[size].text
                                        )}>
                                        {selectedItem.label}
                                    </p>
                                    {selectedItem.supportingText && (
                                        <p
                                            className={cx(
                                                'text-tertiary',
                                                sizes[size].text
                                            )}>
                                            {selectedItem.supportingText}
                                        </p>
                                    )}
                                </section>
                            ) : (
                                <p
                                    className={cx(
                                        'text-placeholder',
                                        sizes[size].text
                                    )}>
                                    {placeholder}
                                </p>
                            )}

                            <ChevronDown
                                aria-hidden="true"
                                className={cx(
                                    'ml-auto shrink-0 text-fg-quaternary',
                                    size === 'lg'
                                        ? 'size-5'
                                        : 'size-4 stroke-[2.25px]'
                                )}
                            />
                        </>
                    )
                }}
            </AriaSelectValue>
        </AriaButton>
    )
}

const Select = ({
    children,
    className,
    hideRequiredIndicator,
    hint,
    icon,
    items,
    label,
    placeholder,
    size = 'md',
    tooltip,
    ...rest
}: SelectProps) => {
    return (
        <SelectContext.Provider value={{ size }}>
            <AriaSelect
                {...rest}
                className={state =>
                    cx(
                        'flex flex-col gap-1.5',
                        typeof className === 'function'
                            ? className(state)
                            : className
                    )
                }>
                {state => (
                    <>
                        {label && (
                            <Label
                                isInvalid={state.isInvalid}
                                isRequired={
                                    hideRequiredIndicator
                                        ? false
                                        : state.isRequired
                                }
                                tooltip={tooltip}>
                                {label}
                            </Label>
                        )}

                        <SelectValue
                            {...state}
                            {...{ placeholder, size }}
                            icon={icon}
                        />

                        <Popover className={rest.popoverClassName} size={size}>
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
                    </>
                )}
            </AriaSelect>
        </SelectContext.Provider>
    )
}

const _Select = Select as typeof Select & {
    ComboBox: typeof ComboBox
    Item: typeof SelectItem
}
_Select.ComboBox = ComboBox
_Select.Item = SelectItem

export { _Select as Select }
