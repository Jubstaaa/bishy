import { describe, expect, it, vi } from 'vitest'

import { announceNewVersion } from './new-version'

function fakePage() {
    const listeners: (() => void)[] = []
    const page = {
        addEventListener: (_type: string, listener: () => void) => {
            listeners.push(listener)
        },
        visibilityState: 'hidden' as DocumentVisibilityState,
    }
    const show = async () => {
        page.visibilityState = 'visible'
        for (const listener of listeners) listener()
        await vi.waitFor(() => undefined)
    }
    return { page, show }
}

describe('announceNewVersion', () => {
    it('announces once when the deployed build differs from the running one', async () => {
        const { page, show } = fakePage()
        const onNewVersion = vi.fn()
        const fetchVersion = vi.fn(() => Promise.resolve('b2'))
        announceNewVersion({
            current: 'b1',
            document: page,
            fetchVersion,
            onNewVersion,
        })

        await show()
        await vi.waitFor(() => {
            expect(onNewVersion).toHaveBeenCalledOnce()
        })
        await show()
        await show()

        expect(onNewVersion).toHaveBeenCalledOnce()
        expect(fetchVersion).toHaveBeenCalledOnce()
    })

    it('stays quiet while the running build is the deployed one', async () => {
        const { page, show } = fakePage()
        const onNewVersion = vi.fn()
        const fetchVersion = vi.fn(() => Promise.resolve('b1'))
        announceNewVersion({
            current: 'b1',
            document: page,
            fetchVersion,
            onNewVersion,
        })

        await show()
        await vi.waitFor(() => {
            expect(fetchVersion).toHaveBeenCalledOnce()
        })

        expect(onNewVersion).not.toHaveBeenCalled()
    })

    it('stays quiet when the version file cannot be read', async () => {
        const { page, show } = fakePage()
        const onNewVersion = vi.fn()
        const fetchVersion = vi.fn(() => Promise.reject(new Error('offline')))
        announceNewVersion({
            current: 'b1',
            document: page,
            fetchVersion,
            onNewVersion,
        })

        await show()
        await vi.waitFor(() => {
            expect(fetchVersion).toHaveBeenCalledOnce()
        })

        expect(onNewVersion).not.toHaveBeenCalled()
    })

    it('does not check while the tab is hidden', () => {
        const { page } = fakePage()
        const fetchVersion = vi.fn(() => Promise.resolve('b2'))
        announceNewVersion({
            current: 'b1',
            document: page,
            fetchVersion,
            onNewVersion: vi.fn(),
        })

        expect(fetchVersion).not.toHaveBeenCalled()
    })
})
