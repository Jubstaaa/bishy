'use client'

import type { ReactElement } from 'react'
import type { CalendarCellProps as AriaCalendarCellProps } from 'react-aria-components'

import { getLocalTimeZone, isToday } from '@internationalized/date'
import { CalendarCell as AriaCalendarCell } from 'react-aria-components'

import { cx } from '../utils/cx'

export const CalendarCell = ({
    date,
    ...props
}: AriaCalendarCellProps): ReactElement => {
    const isTodayDate = isToday(date, getLocalTimeZone())

    return (
        <AriaCalendarCell
            {...props}
            className={({ isDisabled, isFocusVisible, isOutsideMonth }) =>
                cx(
                    'relative size-10 focus:outline-hidden',
                    isDisabled ? 'pointer-events-none' : 'cursor-pointer',
                    isFocusVisible ? 'z-10' : 'z-0',
                    isOutsideMonth && 'opacity-50'
                )
            }
            date={date}>
            {({ formattedDate, isDisabled, isFocusVisible, isSelected }) => (
                <div
                    className={cx(
                        'relative flex size-full items-center justify-center rounded-full text-sm text-ui-secondary hover:text-secondary_hover',
                        isDisabled && 'text-ui-secondary/50',
                        isFocusVisible &&
                            'outline-2 outline-offset-2 outline-focus-ring',
                        isSelected &&
                            !isDisabled &&
                            'bg-brand-solid font-medium text-white hover:bg-brand-solid_hover hover:text-white',
                        !isSelected &&
                            !isDisabled &&
                            'hover:bg-primary_hover hover:font-medium!',
                        !isSelected &&
                            isTodayDate &&
                            'bg-ui-secondary font-medium hover:bg-secondary_hover'
                    )}>
                    {formattedDate}
                </div>
            )}
        </AriaCalendarCell>
    )
}
