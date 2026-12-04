const QUALITY = 75

export interface LoaderArgs {
    quality?: number
    src: string
    width: number
}

export default function imageUrl({ quality, src, width }: LoaderArgs): string {
    if (process.env.CF_IMAGE_DELIVERY !== 'true' || !src.startsWith('/')) {
        return src
    }
    const options = `width=${String(width)},quality=${String(quality ?? QUALITY)},format=auto`
    return `/cdn-cgi/image/${options}/${src.replace(/^\//, '')}`
}
