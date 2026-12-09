import type { Messages } from '@bishy/i18n'
import type { ReactElement, ReactNode } from 'react'

import type { ChapterId } from '@/features/story/chapters'

export type ScreenCopy = Messages['home']['story']['screen']

export interface ScreenProps {
    brands: readonly StoryBrand[]
    copy: ScreenCopy
}

export interface StoryBrand {
    discount: string
    id: string
    logo: string
    title: string
}

export const SCREEN = { height: 640, width: 300 } as const

const SCREENS: Record<ChapterId, (props: ScreenProps) => ReactElement> = {
    app: AppScreen,
    cashback: CashbackScreen,
    security: SecurityScreen,
    transfer: TransferScreen,
    wallet: WalletScreen,
}

export function PhoneScreens({
    active,
    ...props
}: ScreenProps & { active: ChapterId }): ReactElement {
    return (
        <div
            className="relative overflow-hidden bg-background text-foreground select-none"
            style={{ height: SCREEN.height, width: SCREEN.width }}>
            {Object.entries(SCREENS).map(([id, Screen]) => (
                <div
                    aria-hidden={id !== active}
                    className={`absolute inset-0 flex flex-col transition-[opacity,transform] duration-500 ease-out ${id === active ? 'opacity-100' : 'pointer-events-none scale-[0.96] opacity-0'}`}
                    key={id}>
                    <StatusBar />
                    <Screen {...props} />
                </div>
            ))}
        </div>
    )
}

function ActionTile({
    icon,
    label,
}: {
    icon: string
    label: string
}): ReactElement {
    return (
        <li className="flex flex-col items-center gap-1.5 text-[11px] text-muted-foreground">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <span aria-hidden className={`${icon} size-5`} />
            </span>
            {label}
        </li>
    )
}

function AppScreen({ copy }: ScreenProps): ReactElement {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
            <Glow />
            <div className="relative rounded-3xl bg-white p-4 shadow-[0_20px_60px_-20px] shadow-brand">
                {/* eslint-disable-next-line @next/next/no-img-element -- a texture inside the 3D scene, Next's loader cannot size it */}
                <img alt="" className="size-40" src="/images/qr.png" />
            </div>
            <p className="relative text-lg font-semibold">{copy.download}</p>
        </div>
    )
}

function CashbackScreen({ brands, copy }: ScreenProps): ReactElement {
    return (
        <ScreenBody>
            <h3 className="text-xl font-semibold">{copy.cashbackTitle}</h3>
            <div className="rounded-3xl bg-[linear-gradient(135deg,var(--color-solution-green),oklch(0.62_0.15_160))] p-4 text-white">
                <p className="text-xs opacity-80">{copy.cashbackEarned}</p>
                <p className="text-2xl font-bold tracking-tight">+342,50 ₺</p>
            </div>
            <ul className="grid grid-cols-2 gap-2.5">
                {brands.slice(0, 6).map(brand => (
                    <li
                        className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3"
                        key={brand.id}>
                        <span className="flex h-12 w-full items-center justify-center overflow-hidden rounded-xl bg-white">
                            {/* eslint-disable-next-line @next/next/no-img-element -- see AppScreen */}
                            <img
                                alt=""
                                className="size-full object-cover"
                                src={brand.logo}
                            />
                        </span>
                        <span className="text-sm font-semibold text-primary-ink">
                            {brand.discount}
                        </span>
                    </li>
                ))}
            </ul>
        </ScreenBody>
    )
}

function Glow(): ReactElement {
    return (
        <div
            aria-hidden
            className="absolute top-1/4 left-1/2 size-64 -translate-x-1/2 rounded-full bg-brand/25 blur-3xl"
        />
    )
}

function Row({
    amount,
    icon,
    positive = false,
    title,
}: {
    amount: string
    icon: string
    positive?: boolean
    title: string
}): ReactElement {
    return (
        <li className="flex items-center gap-3 py-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-muted">
                <span aria-hidden className={`${icon} size-4`} />
            </span>
            <span className="flex-1 text-sm">{title}</span>
            <span
                className={`text-sm font-semibold ${positive ? 'text-green-700 dark:text-green-400' : ''}`}>
                {amount}
            </span>
        </li>
    )
}

function ScreenBody({ children }: { children: ReactNode }): ReactElement {
    return (
        <div className="flex flex-1 flex-col gap-4 px-5 pt-3">{children}</div>
    )
}

function SecurityScreen({ copy }: ScreenProps): ReactElement {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <Glow />
            <span className="relative flex size-28 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <span className="absolute inset-0 animate-ping rounded-full border border-primary/40 motion-reduce:animate-none" />
                <span
                    aria-hidden
                    className="icon-[lucide--scan-face] size-14 text-primary"
                />
            </span>
            <div className="relative flex flex-col gap-1">
                <p className="text-lg font-semibold">{copy.secured}</p>
                <p className="text-sm text-muted-foreground">
                    {copy.securedHint}
                </p>
            </div>
        </div>
    )
}

function StatusBar(): ReactElement {
    return (
        <div className="flex items-center justify-between px-7 pt-5 pb-2 text-xs font-semibold">
            <span>9:41</span>
            <span className="w-24" />
            <span className="flex items-center gap-1">
                <span aria-hidden className="icon-[lucide--signal] size-3.5" />
                <span aria-hidden className="icon-[lucide--wifi] size-3.5" />
                <span
                    aria-hidden
                    className="icon-[lucide--battery-full] size-4"
                />
            </span>
        </div>
    )
}

function TransferScreen({ copy }: ScreenProps): ReactElement {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <Glow />
            <span className="relative flex size-20 items-center justify-center rounded-full bg-solution-green text-white shadow-[0_0_50px_-8px] shadow-solution-green">
                <span aria-hidden className="icon-[lucide--check] size-10" />
            </span>
            <div className="relative flex flex-col gap-1">
                <p className="text-4xl font-bold tracking-tight">1.250 ₺</p>
                <p className="font-semibold">
                    {copy.sent} · {copy.transactions.transfer}
                </p>
                <p className="text-sm text-muted-foreground">{copy.sentHint}</p>
            </div>
        </div>
    )
}

function WalletScreen({ copy }: ScreenProps): ReactElement {
    const actions = [
        { icon: 'icon-[lucide--send]', label: copy.actions.send },
        { icon: 'icon-[lucide--hand-coins]', label: copy.actions.request },
        { icon: 'icon-[lucide--qr-code]', label: copy.actions.pay },
        { icon: 'icon-[lucide--plus]', label: copy.actions.topUp },
    ]
    return (
        <ScreenBody>
            <div className="flex items-center justify-between">
                <p className="text-lg font-semibold">{copy.greeting} 👋</p>
                <span className="size-9 rounded-full bg-[linear-gradient(135deg,var(--color-brand),var(--color-glow))]" />
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,oklch(0.5_0.19_258),oklch(0.66_0.16_235))] p-5 text-white shadow-[0_20px_50px_-20px] shadow-brand">
                <div className="absolute -top-10 -right-10 size-32 rounded-full bg-white/15 blur-xl" />
                <p className="text-xs opacity-80">{copy.balance}</p>
                <p className="mt-1 text-3xl font-bold tracking-tight">
                    24.580,40 ₺
                </p>
                <p className="mt-4 text-xs opacity-80">{copy.accounts}</p>
                <div className="mt-1.5 flex gap-1.5 text-[11px] font-semibold">
                    {Object.values(copy.accountTypes).map(account => (
                        <span
                            className="rounded-full bg-white/20 px-2.5 py-1"
                            key={account}>
                            {account}
                        </span>
                    ))}
                </div>
            </div>
            <ul className="grid grid-cols-4">
                {actions.map(action => (
                    <ActionTile key={action.label} {...action} />
                ))}
            </ul>
            <div>
                <p className="text-sm font-semibold">{copy.recent}</p>
                <ul className="divide-y divide-border">
                    <Row
                        amount="+12,40 ₺"
                        icon="icon-[lucide--sparkles]"
                        positive
                        title={copy.cashbackTitle}
                    />
                    <Row
                        amount="-248,00 ₺"
                        icon="icon-[lucide--shopping-basket]"
                        title={copy.transactions.market}
                    />
                    <Row
                        amount="-85,00 ₺"
                        icon="icon-[lucide--coffee]"
                        title={copy.transactions.coffee}
                    />
                </ul>
            </div>
        </ScreenBody>
    )
}
