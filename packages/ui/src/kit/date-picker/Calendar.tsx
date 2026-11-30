'use client'

import type { ReactElement } from 'react'
import type {
    CalendarProps as AriaCalendarProps,
    DateValue,
} from 'react-aria-components'

import { ChevronLeft, ChevronRight } from '@untitledui/icons'
import {
    Calendar as AriaCalendar,
    CalendarGrid as AriaCalendarGrid,
    CalendarGridBody as AriaCalendarGridBody,
    CalendarGridHeader as AriaCalendarGridHeader,
    CalendarHeaderCell as AriaCalendarHeaderCell,
    Heading as AriaHeading,
} from 'react-aria-components'

import { Button } from '../buttons/Button'
import { CalendarCell } from './Cell'

export const Calendar = (
    props: Omit<AriaCalendarProps<DateValue>, 'children'>
): ReactElement => (
    <AriaCalendar {...props} className="flex flex-col gap-3">
        <header className="flex items-center justify-between">
            <Button
                className="size-8"
                color="tertiary"
                iconLeading={ChevronLeft}
                size="sm"
                slot="previous"
            />
            <AriaHeading className="text-sm font-semibold text-fg-secondary" />
            <Button
                className="size-8"
                color="tertiary"
                iconLeading={ChevronRight}
                size="sm"
                slot="next"
            />
        </header>
        <AriaCalendarGrid className="w-max" weekdayStyle="short">
            <AriaCalendarGridHeader className="border-b-4 border-transparent">
                {day => (
                    <AriaCalendarHeaderCell className="p-0">
                        <div className="flex size-10 items-center justify-center text-sm font-medium text-ui-secondary">
                            {day.slice(0, 2)}
                        </div>
                    </AriaCalendarHeaderCell>
                )}
            </AriaCalendarGridHeader>
            <AriaCalendarGridBody className="[&_td]:p-0 [&_tr]:border-b-4 [&_tr]:border-transparent [&_tr:last-of-type]:border-none">
                {date => <CalendarCell date={date} />}
            </AriaCalendarGridBody>
        </AriaCalendarGrid>
    </AriaCalendar>
)
