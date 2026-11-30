import type { ReactElement, ReactNode, Ref } from 'react'

export const ROW_CLASS = 'flex w-max gap-6 py-2.5'

export function ReviewsLayout({
    bottomRow,
    header,
    stageRef,
    topRow,
}: {
    bottomRow: ReactNode
    header: ReactNode
    stageRef?: Ref<HTMLDivElement>
    topRow: ReactNode
}): ReactElement {
    return (
        <div
            className="flex flex-col items-center justify-center gap-10"
            ref={stageRef}>
            {header}
            <div className="flex w-full flex-col gap-6 overflow-hidden">
                {topRow}
                {bottomRow}
            </div>
        </div>
    )
}
