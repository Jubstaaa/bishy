import { Button } from '@bishy/ui/components/button'
import { Calendar } from '@bishy/ui/components/calendar'
import { Field, FieldError, FieldLabel } from '@bishy/ui/components/field'
import { Input } from '@bishy/ui/components/input'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@bishy/ui/components/popover'
import { CalendarIcon } from 'lucide-react'
import { useEffect } from 'react'
import { TZDate } from 'react-day-picker'
import { tr } from 'react-day-picker/locale/tr'
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from 'react-hook-form'
import { z } from 'zod'

import { t } from '../copy'

const TIME_ZONE = 'Europe/Istanbul'

const DISPLAY = new Intl.DateTimeFormat('tr-TR', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: TIME_ZONE,
})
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
        <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
            <div className="flex flex-wrap items-center gap-2">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            aria-invalid={fieldState.invalid}
                            id={field.name}
                            type="button"
                            variant="outline">
                            <CalendarIcon />
                            {moment
                                ? DISPLAY.format(moment)
                                : t('dashboard.dateTime.placeholder')}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent align="start" className="w-auto p-0">
                        <Calendar
                            defaultMonth={moment ?? undefined}
                            locale={tr}
                            mode="single"
                            onSelect={day => {
                                if (day) field.onChange(withDay(moment, day))
                            }}
                            selected={moment ?? undefined}
                            timeZone={TIME_ZONE}
                        />
                    </PopoverContent>
                </Popover>
                <Input
                    aria-label={`${label}: ${t('dashboard.dateTime.time')}`}
                    className="w-28"
                    disabled={!moment}
                    onChange={event => {
                        if (moment && event.target.value)
                            field.onChange(withTime(moment, event.target.value))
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
            <FieldError>{fieldState.error?.message}</FieldError>
        </Field>
    )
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

function withDay(current: null | TZDate, day: Date): string {
    return utcOf(
        new TZDate(
            day.getFullYear(),
            day.getMonth(),
            day.getDate(),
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
