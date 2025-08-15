import { useMemo, useState } from 'react'
import styles from './Drops.module.scss'
import useBreakpoints from '../../utils/hooks/useBreakpoints'
import HeaderNavigation from '../../components/HeaderNavigation/HeaderNavigation'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Footer } from '@/components/Footer/Footer'
import { DropWithLink, getDrops, getFutureDrops } from '@/api/drops'
import { Box, Flex } from '@chakra-ui/react'
import { dropIsCurrent, dropIsFuture } from '@/utils/drops'
import { DropsHeader } from '@/pages/drops/components/DropsHeader/DropsHeader'
import DropsDropCard from '@/pages/drops/components/DropsDropCard/DropsDropCard'
import { TabsSelector } from '@/pages/drops/components/TabsSelector/TabsSelector'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import Link from 'next/link'

interface IProps {
    drops: DropWithLink[]
    futureDrops: DropWithLink[]
    performance?: any
}

const Drops = ({ drops, futureDrops, performance }: IProps) => {
    const [tab, setTab] = useState(0)
    const { isMobile } = useBreakpoints()
    console.log('performance', performance)

    const colCount = isMobile ? 1 : 2

    const dropsToShow = useMemo(() => {
        let _drops: DropWithLink[] = []
        const nowSeconds = Date.now() / 1000
        switch (tab) {
            case 0: // all
                _drops = [...futureDrops, ...drops]
                break
            case 1: // upcoming drops is start at in future
                _drops = [...futureDrops, ...drops].filter((i) =>
                    dropIsFuture(i),
                )
                break
            case 2: // current drops is start at in past but less than month ago
                _drops = [...futureDrops, ...drops].filter((i) =>
                    dropIsCurrent(i),
                )
                break
            case 3: // latest drops is start at more than month ago
                _drops = [...futureDrops, ...drops].filter(
                    (i) => i.startAt < nowSeconds - 60 * 60 * 24 * 30,
                )
                break
            default:
                break
        }
        return _drops
            .filter((i) => !!i.previewImg)
            .sort((a, b) => b.startAt - a.startAt)
    }, [drops, futureDrops, tab])

    const dropsToShowColumns: DropWithLink[][] = useMemo(() => {
        const columns: DropWithLink[][] = []
        for (let i = 0; i < dropsToShow.length; i += colCount) {
            columns.push(dropsToShow.slice(i, i + colCount))
        }
        return columns
    }, [dropsToShow, colCount])

    return (
        <>
            <HeaderNavigation mode={'light'} />

            <ContentContainer>
                <div className={styles.container}>
                    <DropsHeader count={drops.length + futureDrops.length} />

                    <Box mt={isMobile ? 32 : 74} mb={isMobile ? 24 : 72}>
                        <TabsSelector setTab={setTab} tab={tab} />
                    </Box>

                    <Flex
                        rowGap={isMobile ? 32 : 120}
                        width={'100%'}
                        flexDirection={'column'}
                    >
                        {dropsToShowColumns.map((col, i) => {
                            return (
                                <DropListRow
                                    key={i}
                                    col={col}
                                    isMobile={isMobile}
                                />
                            )
                        })}
                    </Flex>
                </div>
            </ContentContainer>

            <Footer mode={!isMobile ? 'light' : 'dark'} />
        </>
    )
}

const DropListRow = ({
    col,
    isMobile,
}: {
    col: DropWithLink[]
    isMobile: boolean
}) => {
    return (
        <Flex flexDirection={'row'} width={`100%`} gap={'120px'}>
            {col.map((drop, index) => (
                <Link
                    key={index}
                    style={{
                        width: '100%',
                        maxWidth: isMobile ? '100%' : 'calc(50% - 60px)',
                    }}
                    href={drop.link}
                >
                    <DropsDropCard drop={drop} />
                </Link>
            ))}
        </Flex>
    )
}

export async function getServerSideProps() {
    const t = performance.now()
    const [drops, futureDrops] = await Promise.all([
        getDrops(),
        getFutureDrops(),
    ])
    return {
        props: {
            drops: drops.map((d) => ({
                ...d,
                link: getLinkWithSlug(`/drop/${d.id}`, d),
            })),
            futureDrops: futureDrops.map((d) => ({
                ...d,
                link: getLinkWithSlug(`/drop/upcoming/${d.id}`, d),
            })),
            performance: performance.now() - t,
        },
    }
}

export default Drops
