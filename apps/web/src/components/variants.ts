import { buttonClassName, cardClassName } from '@bishy/ui/kit'

export const card = (className?: string): string =>
    cardClassName(`relative overflow-hidden ${className ?? ''}`)
export const primaryAction = buttonClassName({ color: 'primary', size: 'lg' })
export const secondaryButton = buttonClassName({
    color: 'secondary',
    size: 'lg',
})
