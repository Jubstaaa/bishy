type Query = Record<string, boolean | number | string>

const NOT_IN_CAMPAIGN_FILTER = new Set(['Status'])

export function campaignFilter(query: Query) {
    return {
        isDescending: false,
        ...Object.fromEntries(
            Object.entries(query)
                .filter(([param]) => !NOT_IN_CAMPAIGN_FILTER.has(param))
                .map(([param, value]) => [
                    `${param.charAt(0).toLowerCase()}${param.slice(1)}`,
                    value,
                ])
        ),
    }
}
