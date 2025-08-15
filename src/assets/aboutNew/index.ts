import dynamic from 'next/dynamic'

const Mouce = dynamic(() => import('./mouce.svg'))
const Achtung = dynamic(() => import('./achtung.svg'))
const Circles = dynamic(() => import('./circles.svg'))

export { Mouce, Achtung, Circles }
