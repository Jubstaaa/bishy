declare module 'app-store-scraper' {
    interface AppStoreReview {
        id: string
        score: number
        text: string
        title: string
        userName: string
    }

    const appStore: {
        reviews: (options: {
            country: string
            id: string
            lang?: string
            page?: number
            sort: number
        }) => Promise<AppStoreReview[]>
        sort: { HELPFUL: number; RECENT: number }
    }

    export default appStore
}
