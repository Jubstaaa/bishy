import { driver, type DriveStep } from 'driver.js'

import { t } from '@/copy'
import { markTourSeen } from '@/tour/seen'

import 'driver.js/dist/driver.css'

export function startTour(): () => void {
    const animate = !prefersReducedMotion()
    const tour = driver({
        allowClose: true,
        animate,
        closeBtnLabel: t('customer.tour.skip'),
        doneBtnText: t('customer.tour.done'),
        nextBtnText: t('customer.tour.next'),
        onDestroyed: markTourSeen,
        popoverClass: 'bishy-tour',
        prevBtnText: t('customer.tour.previous'),
        progressText: t('customer.tour.progress', {
            current: '{{current}}',
            total: '{{total}}',
        }),
        showButtons: ['next', 'previous', 'close'],
        showProgress: true,
        smoothScroll: animate,
        steps: steps(),
    })
    tour.drive()
    return () => {
        tour.destroy()
    }
}

function prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function steps(): DriveStep[] {
    return [
        {
            element: () => visibleLink('/profile') ?? document.body,
            popover: {
                description: t('customer.tour.profile.description'),
                title: t('customer.tour.profile.title'),
            },
        },
    ]
}

function visibleLink(href: string): Element | undefined {
    const links = [...document.querySelectorAll(`a[href="${href}"]`)]
    return links.find(link => link.getClientRects().length > 0) ?? links[0]
}
