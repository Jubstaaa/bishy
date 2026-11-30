import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { API_URL, useMockedApp } from '@/testing'

describe('splashes', () => {
    const app = useMockedApp()

    it('lists the splash screens and has no axe violations', async () => {
        app.mock.state.signedIn = true
        app.open('/splashes')
        expect(await screen.findByText('Yaz açılış ekranı')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })

    it('has an accessible create form', async () => {
        app.mock.state.signedIn = true
        app.open('/splashes/create')
        expect(await screen.findByLabelText('Ad')).toBeTruthy()
        expect((await axe(document.body)).violations).toEqual([])
    })
})
