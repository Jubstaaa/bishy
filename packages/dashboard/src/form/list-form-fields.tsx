import type { ReactNode } from 'react'

import { Button } from '@bishy/ui/components/button'
import { Input } from '@bishy/ui/components/input'
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from 'react-hook-form'
import { z } from 'zod'

import {
    cssColorOf,
    OPAQUE_BLACK,
    withCssColor,
} from '../components/argb-color'
import { t } from '../copy'

const numbersSchema = z.array(z.number())

interface ListProps<T extends FieldValues> {
    control: Control<T>
    label: string
    name: FieldPath<T>
}

export function ColorListFormField<T extends FieldValues>(props: ListProps<T>) {
    return (
        <ListFormField
            {...props}
            initial={OPAQUE_BLACK}
            renderItem={(value, onChange, itemLabel) => (
                <Input
                    aria-label={itemLabel}
                    className="h-9 w-20 p-1"
                    onChange={event => {
                        onChange(withCssColor(value, event.target.value))
                    }}
                    type="color"
                    value={cssColorOf(value)}
                />
            )}
        />
    )
}

export function NumberListFormField<T extends FieldValues>(
    props: ListProps<T>
) {
    return (
        <ListFormField
            {...props}
            initial={0}
            renderItem={(value, onChange, itemLabel) => (
                <Input
                    aria-label={itemLabel}
                    className="w-28"
                    inputMode="numeric"
                    onChange={event => {
                        onChange(Number(event.target.value))
                    }}
                    type="number"
                    value={String(value)}
                />
            )}
        />
    )
}

function ListFormField<T extends FieldValues>({
    control,
    initial,
    label,
    name,
    renderItem,
}: ListProps<T> & {
    initial: number
    renderItem: (
        value: number,
        onChange: (next: number) => void,
        itemLabel: string
    ) => ReactNode
}) {
    const { field } = useController({ control, name })
    const items = numbersSchema.catch([]).parse(field.value)
    const set = (next: number[]) => {
        field.onChange(next)
    }
    return (
        <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-sm font-medium text-foreground">
                {label}
            </legend>
            <ul className="flex flex-col gap-2">
                {items.map((value, index) => {
                    const itemLabel = `${label} ${String(index + 1)}`
                    return (
                        <li className="flex items-center gap-2" key={itemLabel}>
                            {renderItem(
                                value,
                                next => {
                                    set(
                                        items.map((item, at) =>
                                            at === index ? next : item
                                        )
                                    )
                                },
                                itemLabel
                            )}
                            <Button
                                aria-label={`${itemLabel}: ${t('dashboard.list.remove')}`}
                                onClick={() => {
                                    set(items.filter((_, at) => at !== index))
                                }}
                                type="button"
                                variant="ghost">
                                {t('dashboard.list.remove')}
                            </Button>
                        </li>
                    )
                })}
            </ul>
            <Button
                className="self-start"
                onClick={() => {
                    set([...items, initial])
                }}
                type="button"
                variant="outline">
                {t('dashboard.list.add')}
            </Button>
        </fieldset>
    )
}
