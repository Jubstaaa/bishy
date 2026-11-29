import localFont from 'next/font/local'

export const mavenPro = localFont({
    declarations: [
        {
            prop: 'unicode-range',
            value: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122',
        },
    ],
    display: 'swap',
    src: '../node_modules/@fontsource-variable/maven-pro/files/maven-pro-latin-wght-normal.woff2',
    variable: '--font-maven-pro',
    weight: '400 900',
})

export const mavenProExt = localFont({
    adjustFontFallback: false,
    declarations: [
        {
            prop: 'unicode-range',
            value: 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+20A0-20AB,U+20AD-20C0',
        },
    ],
    display: 'swap',
    preload: false,
    src: '../node_modules/@fontsource-variable/maven-pro/files/maven-pro-latin-ext-wght-normal.woff2',
    variable: '--font-maven-pro-ext',
    weight: '400 900',
})
