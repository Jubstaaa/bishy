import type { ComponentProps } from 'react'

import { Button } from '@bishy/ui/components/button'
import { Spinner } from '@bishy/ui/components/spinner'

export function PendingButton({
    children,
    disabled,
    isPending,
    ...props
}: ComponentProps<typeof Button> & { isPending: boolean }) {
    return (
        <Button
            {...props}
            aria-busy={isPending}
            disabled={disabled === true || isPending}>
            {isPending ? <Spinner aria-hidden="true" /> : null}
            {children}
        </Button>
    )
}
