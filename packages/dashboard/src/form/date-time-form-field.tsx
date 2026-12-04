import { Button } from '@bishy/ui/components/button'
import { Input } from '@bishy/ui/components/input'
import { TZDate } from '@date-fns/tz'
import { useEffect } from 'react'
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from 'react-hook-form'
import { z } from 'zod'

import { t } from '../copy'
import { LabelledInput } from './labelled-input'

const TIME_ZONE = 'Europe/Istanbul'
const TWO_DIGITS = 2

const textSchema = z.string()

export function DateTimeFormField<T extends FieldValues>({
    clearable = false,
    control,
    label,
    name,
}: {
    clearable?: boolean
    control: Control<T>
    label: string
    name: FieldPath<T>
}) {
    const { field, fieldState } = useController({ control, name })
    const parsed = textSchema.safeParse(field.value)
    const moment =
        parsed.success && parsed.data ? inIstanbul(parsed.data) : null
    const canonical = moment ? utcOf(moment) : undefined
    const { onChange, value } = field
    useEffect(() => {
        if (canonical && value !== canonical) onChange(canonical)
    }, [canonical, onChange, value])
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-end gap-2">
                <LabelledInput
                    className="w-full sm:w-48"
                    error={fieldState.error?.message}
                    label={label}
                    name={field.name}
                    onBlur={field.onBlur}
                    onChange={day => {
                        if (day) field.onChange(withDay(moment, day))
                    }}
                    type="date"
                    value={moment ? dateOf(moment) : ''}
                />
                <Input
                    aria-label={`${label}: ${t('dashboard.dateTime.time')}`}
                    className="w-28"
                    disabled={!moment}
                    onChange={event => {
                        const time = event.target.value
                        if (moment && time)
                            field.onChange(withTime(moment, time))
                    }}
                    type="time"
                    value={moment ? timeOf(moment) : ''}
                />
                {clearable && moment ? (
                    <Button
                        onClick={() => {
                            field.onChange(null)
                        }}
                        type="button"
                        variant="ghost">
                        {t('dashboard.dateTime.clear')}
                    </Button>
                ) : null}
            </div>
        </div>
    )
}

function dateOf(moment: TZDate): string {
    const part = (value: number, width: number) =>
        String(value).padStart(width, '0')
    return `${part(moment.getFullYear(), 4)}-${part(moment.getMonth() + 1, TWO_DIGITS)}-${part(moment.getDate(), TWO_DIGITS)}`
}

function inIstanbul(value: string): null | TZDate {
    const date = new TZDate(value, TIME_ZONE)
    return Number.isNaN(date.getTime()) ? null : date
}

function timeOf(moment: TZDate): string {
    const part = (value: number) => String(value).padStart(TWO_DIGITS, '0')
    return `${part(moment.getHours())}:${part(moment.getMinutes())}`
}

function utcOf(moment: TZDate): string {
    return new Date(moment.getTime()).toISOString()
}

function withDay(current: null | TZDate, day: string): string {
    const [year = 0, month = 1, date = 1] = day.split('-').map(Number)
    return utcOf(
        new TZDate(
            year,
            month - 1,
            date,
            current?.getHours() ?? 0,
            current?.getMinutes() ?? 0,
            TIME_ZONE
        )
    )
}

function withTime(current: TZDate, time: string): string {
    const [hours = 0, minutes = 0] = time.split(':').map(Number)
    return utcOf(
        new TZDate(
            current.getFullYear(),
            current.getMonth(),
            current.getDate(),
            hours,
            minutes,
            TIME_ZONE
        )
    )
}
