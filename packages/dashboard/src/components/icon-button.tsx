import type { ComponentType } from 'react'

import { Button } from '@bishy/ui/components/button'
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@bishy/ui/components/tooltip'

export function IconButton({
    className,
    icon: Icon,
    label,
    onClick,
    variant = 'ghost',
}: {
    className?: string
    icon: ComponentType<{ 'aria-hidden'?: boolean }>
    label: string
    onClick: () => void
    variant?: 'ghost' | 'outline'
}) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    aria-label={label}
                    className={className}
                    onClick={onClick}
                    size="icon"
                    type="button"
                    variant={variant}>
                    <Icon aria-hidden />
                </Button>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
        </Tooltip>
    )
}
