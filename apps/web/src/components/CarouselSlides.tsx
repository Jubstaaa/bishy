import type { ReactElement, ReactNode, Ref } from 'react'

export function CarouselSlides({
    slideClassName,
    slides,
    spaceClassName,
    viewport,
}: {
    slideClassName: string
    slides: readonly ReactNode[]
    spaceClassName: string
    viewport?: Ref<HTMLDivElement>
}): ReactElement {
    return (
        <div className="h-full w-full overflow-hidden" ref={viewport}>
            <div className={`flex ${spaceClassName}`}>
                {slides.map((slide, index) => (
                    <div
                        className={`min-w-0 shrink-0 ${slideClassName}`}
                        key={index}>
                        {slide}
                    </div>
                ))}
            </div>
        </div>
    )
}
