import { useState } from 'react'

export function useWizard(stepCount: number) {
    const [index, setIndex] = useState(0)
    return {
        back: () => {
            setIndex(current => Math.max(0, current - 1))
        },
        index,
        isLast: index === stepCount - 1,
        next: () => {
            setIndex(current => Math.min(stepCount - 1, current + 1))
        },
        reset: () => {
            setIndex(0)
        },
    }
}
