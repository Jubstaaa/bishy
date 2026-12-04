export const VERSION_PATH = '/version.json'

export function announceNewVersion({
    current,
    document: page = document,
    fetchVersion = async () => {
        const response = await fetch(VERSION_PATH, { cache: 'no-store' })
        if (!response.ok) return undefined
        const { build } = (await response.json()) as { build?: unknown }
        return typeof build === 'string' ? build : undefined
    },
    onNewVersion,
}: {
    current: string
    document?: Pick<Document, 'addEventListener' | 'visibilityState'>
    fetchVersion?: () => Promise<string | undefined>
    onNewVersion: () => void
}): void {
    let announced = false
    page.addEventListener('visibilitychange', () => {
        if (announced || page.visibilityState !== 'visible') return
        void fetchVersion()
            .then(latest => {
                if (announced || latest === undefined || latest === current)
                    return
                announced = true
                onNewVersion()
            })
            .catch(() => undefined)
    })
}
