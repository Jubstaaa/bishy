import { render, screen } from '@testing-library/react'
import { Mail01 } from '@untitledui/icons'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Badge, BadgeWithDot, BadgeWithIcon } from './Badges'

describe('Badges', () => {
    it('renders the text of every variant', () => {
        render(
            <>
                <Badge color="gray">Taslak</Badge>
                <BadgeWithDot color="success" type="modern">
                    Aktif
                </BadgeWithDot>
                <BadgeWithIcon color="brand" iconLeading={Mail01}>
                    Yeni
                </BadgeWithIcon>
            </>
        )

        for (const text of ['Taslak', 'Aktif', 'Yeni']) {
            expect(screen.getByText(text)).toBeTruthy()
        }
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <>
                <Badge color="error">Hata</Badge>
                <BadgeWithDot color="warning" type="modern">
                    Beklemede
                </BadgeWithDot>
            </>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
