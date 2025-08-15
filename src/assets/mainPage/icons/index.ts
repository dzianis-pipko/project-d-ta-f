import dynamic from 'next/dynamic'

const PauseIcon = dynamic(() => import('./pause.svg'))
const PlayIcon = dynamic(() => import('./play.svg'))

const PlayDarkIcon = dynamic(() => import('./playDark.svg'))

const SliderArrowLeftIcon = dynamic(() => import('./sliderArrowLeft.svg'))

const SliderArrowRightIcon = dynamic(() => import('./sliderArrowRight.svg'))

const SliderArrowLeftMobileIcon = dynamic(
    () => import('./sliderArrowLeftMobile.svg'),
)

const SliderArrowRightMobileIcon = dynamic(
    () => import('./sliderArrowRightMobile.svg'),
)

const ArrowLeft = dynamic(() => import('./arrow-left.svg'))

const ArrowRight = dynamic(() => import('./arrow-right.svg'))

const InteractIcon = dynamic(() => import('./interact.svg'))

const BuyNowIcon = dynamic(() => import('./buyNow.svg'))

const SignatureIcon = dynamic(() => import('./signature.svg'))

const CirclesIcon = dynamic(() => import('./circles.svg'))

const ShellIcon = dynamic(() => import('./shell.svg'))

const ShieldIcon = dynamic(() => import('./shield.svg'))

export {
    PauseIcon,
    PlayIcon,
    PlayDarkIcon,
    SliderArrowLeftIcon,
    SliderArrowRightMobileIcon,
    SliderArrowLeftMobileIcon,
    SliderArrowRightIcon,
    ArrowLeft,
    ArrowRight,
    InteractIcon,
    BuyNowIcon,
    ShieldIcon,
    SignatureIcon,
    ShellIcon,
    CirclesIcon,
}
