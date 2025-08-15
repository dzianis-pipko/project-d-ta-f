import dynamic from 'next/dynamic'

const Christies = dynamic(() => import('./christies.svg'))
const Decentraland = dynamic(() => import('./decentraland.svg'))
const Tezos = dynamic(() => import('./tezos.svg'))
const Metaverse = dynamic(() => import('./metaverse.svg'))
const NYU = dynamic(() => import('./nyu.svg'))
const WebSummit = dynamic(() => import('./websummit.svg'))
const Fuelarts = dynamic(() => import('./fuelarts.svg'))
const TezosMini = dynamic(() => import('./tezosmini.svg'))
const Hackernoon = dynamic(() => import('./hackernoon.svg'))
const TechBullion = dynamic(() => import('./techBullion.svg'))
const Chainsaw = dynamic(() => import('./chainsaw.svg'))
const DarkArt = dynamic(() => import('./darkart.svg'))
const TheWorldArtNews = dynamic(() => import('./theworldartnews.svg'))
const Kinbini = dynamic(() => import('./konbini.svg'))
const UsaArt = dynamic(() => import('./usaart.svg'))
const Billboard = dynamic(() => import('./billboard.svg'))

export {
    Christies,
    Tezos,
    Decentraland,
    Metaverse,
    NYU,
    WebSummit,
    Fuelarts,
    TezosMini,
    Hackernoon,
    TechBullion,
    Chainsaw,
    DarkArt,
    TheWorldArtNews,
    Kinbini,
    UsaArt,
    Billboard,
}
