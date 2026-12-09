import localFont from 'next/font/local'

export const geist = localFont({
    declarations: [
        {
            prop: 'unicode-range',
            value: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122',
        },
    ],
    display: 'swap',
    src: '../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
    variable: '--font-geist',
    weight: '100 900',
})

export const geistExt = localFont({
    adjustFontFallback: false,
    declarations: [
        {
            prop: 'unicode-range',
            value: 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+20A0-20AB,U+20AD-20C0',
        },
    ],
    display: 'swap',
    preload: false,
    src: '../node_modules/@fontsource-variable/geist/files/geist-latin-ext-wght-normal.woff2',
    variable: '--font-geist-ext',
    weight: '100 900',
})
