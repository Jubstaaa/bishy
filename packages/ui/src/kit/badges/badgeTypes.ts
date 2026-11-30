export type BadgeColors =
    | 'blue'
    | 'brand'
    | 'error'
    | 'gray'
    | 'indigo'
    | 'orange'
    | 'pink'
    | 'purple'
    | 'sky'
    | 'slate'
    | 'success'
    | 'warning'

export type BadgeTypeToColorMap<T> = {
    [K in ExtractBadgeKeys<T>]: ExtractColorKeys<T[K]>
}

export type ExtractBadgeKeys<T> = keyof T
export type ExtractColorKeys<T> = T extends { styles: infer C }
    ? keyof C
    : never
export type IconComponentType = React.FunctionComponent<{
    className?: string
    strokeWidth?: number | string
}>
export type Sizes = 'lg' | 'md' | 'sm'

export const badgeTypes = {
    badgeColor: 'color',
    badgeModern: 'modern',
    pillColor: 'pill-color',
} as const

export type BadgeTypes = (typeof badgeTypes)[keyof typeof badgeTypes]
