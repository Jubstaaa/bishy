import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { LoadingIndicator } from '../loading-indicator/LoadingIndicator'
import { Skeleton } from './Skeleton'

describe('loading states', () => {
    it('hides the skeleton from assistive technology', () => {
        const { container } = render(<Skeleton className="h-8" />)

        expect(container.firstElementChild?.getAttribute('aria-hidden')).toBe(
            'true'
        )
    })

    it('announces the loading indicator with the label it is given', () => {
        render(<LoadingIndicator label="Yükleniyor" />)

        expect(screen.getByRole('status').textContent).toBe('Yükleniyor')
    })

    it('can hide the label visually and still pass axe', async () => {
        const { container } = render(
            <LoadingIndicator isLabelHidden label="Yükleniyor" />
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
