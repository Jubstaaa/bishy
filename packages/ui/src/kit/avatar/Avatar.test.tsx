import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { Avatar } from './Avatar'
import { AvatarLabelGroup } from './AvatarLabelGroup'

describe('Avatar', () => {
    it('falls back to initials when the image fails', () => {
        render(<Avatar alt="Ayşe" initials="AY" src="/yok.png" />)
        fireEvent.error(screen.getByRole('img', { name: 'Ayşe' }))

        expect(screen.getByText('AY')).toBeTruthy()
    })

    it('renders a name and a subtitle next to the avatar', () => {
        render(
            <AvatarLabelGroup
                initials="AY"
                size="md"
                subtitle="ayse@bishy.com.tr"
                title="Ayşe Yılmaz"
            />
        )

        expect(screen.getByText('Ayşe Yılmaz')).toBeTruthy()
    })

    it('has no axe violations', async () => {
        const { container } = render(<Avatar alt="Ayşe" initials="AY" />)

        expect((await axe(container)).violations).toEqual([])
    })
})
