import type { ReactElement } from 'react'

export function AuroraBackdrop({
    floor = false,
}: {
    floor?: boolean
}): ReactElement {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]">
            <div className="absolute -top-1/3 -left-1/4 size-[60rem] animate-aurora rounded-full bg-[radial-gradient(closest-side,--alpha(var(--color-brand)/45%),transparent)] blur-3xl motion-reduce:animate-none" />
            <div className="absolute top-1/4 -right-1/3 size-[52rem] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(56_189_248/0.28),transparent)] blur-3xl [animation-delay:-7s] motion-reduce:animate-none" />
            <div className="absolute -bottom-1/2 left-1/4 size-[48rem] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.22),transparent)] blur-3xl [animation-delay:-12s] motion-reduce:animate-none" />
            {floor ? (
                <div className="absolute inset-x-[-50%] bottom-[-10%] h-[55%] [perspective:700px]">
                    <div className="size-full origin-bottom animate-grid-flow bg-[linear-gradient(to_right,rgb(125_211_252/0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgb(125_211_252/0.14)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_top,black,transparent_85%)] [transform:rotateX(62deg)] motion-reduce:animate-none" />
                </div>
            ) : null}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--color-background)_100%)]" />
        </div>
    )
}
