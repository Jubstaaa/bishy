import type { ComponentPropsWithRef } from 'react'

export function ChoiceButton({
    children,
    ...props
}: ComponentPropsWithRef<'button'>) {
    return (
        <button
            {...props}
            className="flex min-h-14 w-full cursor-pointer flex-col items-start gap-1 rounded-2xl bg-ui-primary p-4 text-left shadow-xs ring-1 ring-ui-secondary outline-focus-ring transition hover:bg-primary_hover focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            type="button">
            {children}
        </button>
    )
}
