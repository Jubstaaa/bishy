import type { ReactElement, ReactNode, Ref } from 'react'

export function HeroLayout({
    info,
    intro,
    introRef,
    phones,
}: {
    info: ReactNode
    intro: ReactNode
    introRef?: Ref<HTMLElement>
    phones: ReactNode
}): ReactElement {
    return (
        <>
            <section
                className="flex flex-col items-center justify-center gap-6"
                ref={introRef}>
                {intro}
            </section>
            <div className="mt-0 flex w-full items-center justify-between gap-5 lg:mt-40">
                <div className="flex w-full flex-col justify-between gap-16 lg:flex-row lg:gap-0">
                    {phones}
                    {info}
                </div>
            </div>
        </>
    )
}
