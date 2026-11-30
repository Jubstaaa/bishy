import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            text: [
                'display-xs',
                'display-sm',
                'display-md',
                'display-lg',
                'display-xl',
                'display-2xl',
            ],
        },
    },
})

export const cx = twMerge

export function sortCx<
    T extends Record<
        string,
        | number
        | Record<string, number | Record<string, number | string> | string>
        | string
    >,
>(classes: T): T {
    return classes
}
