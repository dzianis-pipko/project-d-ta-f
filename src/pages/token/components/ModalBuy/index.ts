import dynamic from 'next/dynamic'

const ModalBuy = dynamic(() => import('./ModalBuy'), { ssr: false })

export default ModalBuy
