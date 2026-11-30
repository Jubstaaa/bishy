export const TOUR_SEEN_KEY = 'bishy.customer.tour.seen'

export function hasSeenTour(): boolean {
    try {
        return localStorage.getItem(TOUR_SEEN_KEY) === '1'
    } catch {
        return true
    }
}

export function markTourSeen(): void {
    try {
        localStorage.setItem(TOUR_SEEN_KEY, '1')
    } catch {
        return
    }
}
