const DATA_URL_PREFIX = /^data:[^,]*,/u

export function readBase64(file: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.addEventListener('load', () => {
            const { result } = reader
            if (typeof result === 'string')
                resolve(result.replace(DATA_URL_PREFIX, ''))
            else reject(new Error('unexpected reader result'))
        })
        reader.addEventListener('error', () => {
            reject(reader.error ?? new Error('read failed'))
        })
        reader.readAsDataURL(file)
    })
}
