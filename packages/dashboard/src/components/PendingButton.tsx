import type { ComponentProps } from 'react'

import { Button } from '@bishy/ui/kit'

type ButtonProps = Omit<ComponentProps<typeof Button>, 'href'>

export function PendingButton({
    children,
    disabled,
    isDisabled,
    isPending,
    ...props
}: ButtonProps & { disabled?: boolean; isPending: boolean }) {
    return (
        <Button
            {...props}
            isDisabled={disabled === true || isDisabled === true}
            isLoading={isPending}
            showTextWhileLoading>
            {children}
        </Button>
    )
}
