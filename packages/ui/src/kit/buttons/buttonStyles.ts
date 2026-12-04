import { cx, sortCx } from '../utils/cx'

export const styles = sortCx({
    colors: {
        'link-color': {
            root: [
                'justify-normal rounded p-0! text-brand-secondary hover:text-brand-secondary_hover',

                '*:data-text:underline *:data-text:decoration-transparent hover:*:data-text:decoration-fg-brand-secondary_alt',

                '*:data-icon:text-fg-brand-secondary_alt hover:*:data-icon:text-fg-brand-secondary_hover',
            ].join(' '),
        },
        'link-destructive': {
            root: [
                'justify-normal rounded p-0! text-error-primary outline-error hover:text-error-primary_hover',

                '*:data-text:underline *:data-text:decoration-transparent *:data-text:underline-offset-2 hover:*:data-text:decoration-current',

                '*:data-icon:text-fg-error-secondary hover:*:data-icon:text-fg-error-primary',
            ].join(' '),
        },
        'link-gray': {
            root: [
                'justify-normal rounded p-0! text-tertiary hover:text-tertiary_hover',

                '*:data-text:underline *:data-text:decoration-transparent hover:*:data-text:decoration-fg-quaternary',

                '*:data-icon:text-fg-quaternary hover:*:data-icon:text-fg-quaternary_hover',
            ].join(' '),
        },
        'primary': {
            root: [
                'bg-brand-solid text-white shadow-xs-skeuomorphic ring-1 ring-transparent ring-inset hover:bg-brand-solid_hover data-loading:bg-brand-solid_hover',

                'before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0%',

                '*:data-icon:text-white/60 hover:*:data-icon:text-white/70',
            ].join(' '),
        },
        'primary-destructive': {
            root: [
                'bg-error-solid text-white shadow-xs-skeuomorphic ring-1 ring-transparent outline-error ring-inset hover:bg-error-solid_hover data-loading:bg-error-solid_hover',

                'before:absolute before:inset-px before:border before:border-white/12 before:mask-b-from-0%',

                '*:data-icon:text-white/60 hover:*:data-icon:text-white/70',
            ].join(' '),
        },
        'secondary': {
            root: [
                'bg-ui-primary text-ui-secondary shadow-xs-skeuomorphic ring-1 ring-ui-primary ring-inset hover:bg-primary_hover hover:text-secondary_hover data-loading:bg-primary_hover',

                '*:data-icon:text-fg-quaternary hover:*:data-icon:text-fg-quaternary_hover',
            ].join(' '),
        },
        'secondary-destructive': {
            root: [
                'bg-ui-primary text-error-primary shadow-xs-skeuomorphic ring-1 ring-error_subtle outline-error ring-inset hover:bg-error-primary hover:text-error-primary_hover data-loading:bg-error-primary',

                '*:data-icon:text-fg-error-secondary hover:*:data-icon:text-fg-error-primary',
            ].join(' '),
        },
        'tertiary': {
            root: [
                'text-tertiary hover:bg-primary_hover hover:text-tertiary_hover data-loading:bg-primary_hover',

                '*:data-icon:text-fg-quaternary hover:*:data-icon:text-fg-quaternary_hover',
            ].join(' '),
        },
        'tertiary-destructive': {
            root: [
                'text-error-primary outline-error hover:bg-error-primary hover:text-error-primary_hover data-loading:bg-error-primary',

                '*:data-icon:text-fg-error-secondary hover:*:data-icon:text-fg-error-primary',
            ].join(' '),
        },
    },
    common: {
        icon: 'pointer-events-none size-5 shrink-0 transition-inherit-all',
        root: [
            'group relative inline-flex h-max cursor-pointer items-center justify-center whitespace-nowrap outline-brand transition duration-100 ease-linear before:absolute focus-visible:outline-2 focus-visible:outline-offset-2',

            'in-data-input-wrapper:shadow-xs in-data-input-wrapper:focus:!z-50 in-data-input-wrapper:in-data-leading:-mr-px in-data-input-wrapper:in-data-leading:rounded-r-none in-data-input-wrapper:in-data-leading:before:rounded-r-none in-data-input-wrapper:in-data-trailing:-ml-px in-data-input-wrapper:in-data-trailing:rounded-l-none in-data-input-wrapper:in-data-trailing:before:rounded-l-none',

            'disabled:cursor-not-allowed disabled:opacity-50 in-data-input-wrapper:disabled:opacity-100',

            '*:data-icon:pointer-events-none *:data-icon:size-5 *:data-icon:shrink-0 *:data-icon:transition-inherit-all',
        ].join(' '),
    },

    sizes: {
        lg: {
            linkRoot: 'gap-1.5 *:data-text:underline-offset-4',
            root: 'gap-1.5 rounded-lg px-4 py-2.5 text-md font-semibold before:rounded-[7px] data-icon-only:p-3',
        },
        md: {
            linkRoot: 'gap-1 *:data-text:underline-offset-4',
            root: [
                'gap-1 rounded-lg px-3.5 py-2.5 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2.5',
                'in-data-input-wrapper:gap-1.5 in-data-input-wrapper:px-4 in-data-input-wrapper:text-md in-data-input-wrapper:data-icon-only:p-3',
            ].join(' '),
        },
        sm: {
            linkRoot: 'gap-1 *:data-text:underline-offset-3',
            root: [
                'gap-1 rounded-lg px-3 py-2 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2',
                'in-data-input-wrapper:px-3.5 in-data-input-wrapper:py-2.5 in-data-input-wrapper:data-icon-only:p-2.5',
            ].join(' '),
        },
        xl: {
            linkRoot: 'gap-1.5 *:data-text:underline-offset-4',
            root: 'gap-1.5 rounded-lg px-4.5 py-3 text-md font-semibold before:rounded-[7px] data-icon-only:p-3.5',
        },
        xs: {
            linkRoot: 'gap-1 *:data-text:underline-offset-3',
            root: [
                'gap-1 rounded-lg px-2.5 py-1.5 text-sm font-semibold before:rounded-[7px] data-icon-only:p-2',
                'in-data-input-wrapper:px-3.5 in-data-input-wrapper:py-2.5 in-data-input-wrapper:data-icon-only:p-2.5',
                '*:data-icon:size-4 *:data-icon:stroke-[2.25px]',
            ].join(' '),
        },
    },
})

export const LINK_COLORS = new Set([
    'link-color',
    'link-destructive',
    'link-gray',
])

const getLoadingClass = (
    isLoading: boolean | undefined,
    showTextWhileLoading: boolean | undefined
): string | undefined => {
    if (!isLoading) return undefined

    return showTextWhileLoading
        ? '[&>*:not([data-icon=loading]):not([data-text])]:hidden'
        : '[&>*:not([data-icon=loading])]:invisible'
}

export interface ButtonClassOptions {
    className?: string
    color: keyof typeof styles.colors
    isLinkType: boolean
    loading?: boolean
    showTextWhileLoading?: boolean
    size: keyof typeof styles.sizes
}

export const getButtonClassName = ({
    className,
    color,
    isLinkType,
    loading,
    showTextWhileLoading,
    size,
}: ButtonClassOptions): string =>
    cx(
        styles.common.root,
        styles.sizes[size].root,
        styles.colors[color].root,
        isLinkType && styles.sizes[size].linkRoot,
        loading && 'pointer-events-none disabled:opacity-100',
        getLoadingClass(loading, showTextWhileLoading),
        className
    )

export const buttonClassName = ({
    className,
    color = 'primary',
    size = 'sm',
}: {
    className?: string
    color?: keyof typeof styles.colors
    size?: keyof typeof styles.sizes
} = {}): string =>
    getButtonClassName({
        className,
        color,
        isLinkType: LINK_COLORS.has(color),
        size,
    })
