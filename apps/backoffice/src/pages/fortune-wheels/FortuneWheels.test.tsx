import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

const WHEEL_ID = 'f0000000-0000-4000-8000-000000000001'

describe('fortune wheel', () => {
    const app = useMockedApp()

    it('lists the slices and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/fortune-wheels')
        expect((await screen.findAllByText('Ödül')).length).toBeGreaterThan(0)
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('shows a slice without status or creation date', async () => {
        app.mock.state.signedIn = true
        app.open(`/fortune-wheels/show/${WHEEL_ID}`)
        expect(await screen.findByText('Olasılık')).toBeTruthy()
        expect(screen.queryByText('Durum')).toBeNull()
        expect(screen.queryByText('Oluşturulma')).toBeNull()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has an accessible create form', async () => {
        app.mock.state.signedIn = true
        app.open('/fortune-wheels/create')
        expect(await screen.findByLabelText('Olasılık')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('lists the spins of customers without row links', async () => {
        app.mock.state.signedIn = true
        app.open('/user-fortune-wheels')
        expect(await screen.findByText('Ayşe Yılmaz')).toBeTruthy()
        expect(screen.queryAllByRole('link', { name: /Ayşe/u })).toEqual([])
        expect((await axe(document.body)).violations).toEqual([])
    })
})
