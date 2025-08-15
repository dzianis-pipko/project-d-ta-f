import dynamic from 'next/dynamic'

const LogoIcon = dynamic(() => import('./logo.svg'))
const LogoIconRed = dynamic(() => import('./logoRed.svg'))
const LogoIconMobile = dynamic(() => import('./logoMobile.svg'))

const LogoIconBlack = dynamic(() => import('./logoBlack.svg'))

export { LogoIcon, LogoIconRed, LogoIconMobile, LogoIconBlack }
