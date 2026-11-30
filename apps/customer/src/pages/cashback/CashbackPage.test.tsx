import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('campaigns and help', () => {
    const app = useMockedApp()

    it('lists the campaigns with the discount and the terms', async () => {
        app.mock.state.signedIn = true
        app.open('/cashback')

        expect(await screen.findByText('Kahve Dünyası')).toBeTruthy()
        expect(screen.getByText('%10')).toBeTruthy()
        expect(screen.getAllByText(/Süresiz/u).length).toBe(3)
    })

    it('opens from the home page', async () => {
        app.mock.state.signedIn = true
        app.open('/')
        await screen.findByText('Merhaba, Elif')
        const links = await screen.findAllByRole('link', { name: 'Tümünü gör' })
        const cashback = links.find(
            link => link.getAttribute('href') === '/cashback'
        )

        expect(cashback).toBeTruthy()
    })

    it('shows the questions in their order and expands an answer', async () => {
        app.mock.state.signedIn = true
        app.open('/faq')
        const questions = await screen.findAllByText(/\?$/u)

        expect(questions.map(item => item.textContent)).toEqual([
            'Kartımı kaybedersem ne yapmalıyım?',
            'Cashback ne zaman hesabıma geçer?',
        ])
        await userEvent.click(questions[1] ?? document.body)
        expect(
            screen.getByText('Harcamandan sonraki gün hesabına yatar.')
        ).toBeTruthy()
    })
})
