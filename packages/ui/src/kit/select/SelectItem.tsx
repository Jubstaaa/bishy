'use client'

import type { ReactElement, ReactNode } from 'react'
import type { ListBoxItemProps as AriaListBoxItemProps } from 'react-aria-components'

import { Check } from '@untitledui/icons'
import { isValidElement, useContext } from 'react'
import {
    ListBoxItem as AriaListBoxItem,
    Text as AriaText,
} from 'react-aria-components'

import type { SelectItemType } from './SelectShared'

import { cx } from '../utils/cx'
import { isReactComponent } from '../utils/isReactComponent'
import { SelectContext, sizes } from './SelectShared'

interface SelectItemProps
    extends Omit<AriaListBoxItemProps<SelectItemType>, 'id'>, SelectItemType {}

const ItemIcon = ({
    icon,
}: {
    icon: SelectItemType['icon']
}): null | ReactNode => {
    if (isReactComponent(icon)) {
        const Icon = icon

        return <Icon aria-hidden="true" data-icon />
    }

    return isValidElement(icon) ? icon : null
}

export const SelectItem = ({
    children,
    className,
    icon: Icon,
    id,
    isDisabled,
    label,
    supportingText,
    value,
    ...props
}: SelectItemProps): ReactElement => {
    const { size } = useContext(SelectContext)
    const labelOrChildren =
        label ?? (typeof children === 'string' ? children : '')
    const textValue = supportingText
        ? `${labelOrChildren} ${supportingText}`
        : labelOrChildren

    return (
        <AriaListBoxItem
            id={id}
            isDisabled={isDisabled}
            textValue={textValue}
            value={
                value ?? {
                    icon: Icon,
                    id,
                    isDisabled,
                    label: labelOrChildren,
                    supportingText,
                }
            }
            {...props}
            className={state =>
                cx(
                    'w-full py-px outline-hidden',
                    size === 'sm' ? 'px-1' : 'px-1.5',
                    typeof className === 'function'
                        ? className(state)
                        : className
                )
            }>
            {state => (
                <div
                    className={cx(
                        'flex cursor-pointer items-center rounded-md outline-hidden select-none',
                        (state.isFocused ||
                            state.isHovered ||
                            state.isSelected) &&
                            'bg-primary_hover',
                        state.isDisabled && 'cursor-not-allowed opacity-50',
                        state.isFocusVisible &&
                            'ring-2 ring-focus-ring ring-inset',
                        '*:data-icon:shrink-0 *:data-icon:text-fg-quaternary',
                        sizes[size].root
                    )}>
                    <ItemIcon icon={Icon} />
                    <div
                        className={cx(
                            'flex w-full min-w-0 flex-1 flex-wrap',
                            sizes[size].textContainer
                        )}>
                        <AriaText
                            className={cx(
                                'truncate font-medium whitespace-nowrap text-ui-primary',
                                sizes[size].text
                            )}
                            slot="label">
                            {label ??
                                (typeof children === 'function'
                                    ? children(state)
                                    : children)}
                        </AriaText>
                        {supportingText && (
                            <AriaText
                                className={cx(
                                    'whitespace-nowrap text-tertiary',
                                    sizes[size].text
                                )}
                                slot="description">
                                {supportingText}
                            </AriaText>
                        )}
                    </div>
                    {state.isSelected && (
                        <Check
                            aria-hidden="true"
                            className={cx(
                                'ml-auto size-5 text-fg-brand-primary',
                                size === 'sm' && 'size-4 stroke-[2.25px]'
                            )}
                        />
                    )}
                </div>
            )}
        </AriaListBoxItem>
    )
}
