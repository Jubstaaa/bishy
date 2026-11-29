const QUALITY = 75

export interface LoaderArgs {
    quality?: number
    src: string
    width: number
}

export default function cloudflareImageLoader({
    quality,
    src,
    width,
}: LoaderArgs): string {
    if (process.env.NODE_ENV !== 'production') {
        return src
    }
    const options = `width=${width},quality=${quality ?? QUALITY},format=auto`
    return `/cdn-cgi/image/${options}/${src.replace(/^\//, '')}`
}
