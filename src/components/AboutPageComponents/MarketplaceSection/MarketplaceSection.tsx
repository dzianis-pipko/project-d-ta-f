import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './MarketplaceSection.module.scss'
import React, { useEffect, useState } from 'react'
import { Box, Flex, Grid } from '@chakra-ui/react'
import { boxes } from '@/utils/aboutNewData'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

export const MarketplaceSection = () => {
    const { isMobile, isLg, isXl } = useBreakpoints()
    console.log('isMobile: ', isMobile)
    console.log('isLg: ', isLg)
    const [activeIndexes, setActiveIndexes] = useState<number[]>([])

    useEffect(() => {
        const interval = setInterval(
            () => {
                if (activeIndexes.length < 5) {
                    const randomIndex = Math.floor(Math.random() * boxes.length)
                    setActiveIndexes((prevIndexes) => [
                        ...prevIndexes,
                        randomIndex,
                    ])
                    setTimeout(
                        () => {
                            setActiveIndexes((prevIndexes) =>
                                prevIndexes.filter(
                                    (idx) => idx !== randomIndex,
                                ),
                            )
                        },
                        Math.floor(Math.random() * (7000 - 4000) + 4000),
                    )
                }
            },
            Math.floor(Math.random() * (2000 - 1000) + 1000),
        )

        return () => clearInterval(interval)
    }, [activeIndexes])

    return (
        <Box width={'100%'} mt={isMobile ? 80 : 64}>
            <ContentContainer>
                <Grid
                    width={'100%'}
                    gridTemplateColumns={
                        isMobile
                            ? '1fr'
                            : isLg
                              ? 'repeat(9, 1fr)'
                              : 'repeat(12, 1fr)'
                    }
                    gridTemplateRows={
                        isMobile
                            ? 'auto'
                            : isLg
                              ? '1fr 186px 186px 1fr'
                              : '1fr 186px 186px 1fr'
                    }
                    background={'#D8D8D8'}
                    gap={1}
                    border={isMobile ? 'none' : '1px solid #D8D8D8'}
                >
                    {isLg &&
                        boxes
                            .filter(
                                (_, index) =>
                                    !(index >= 9 && index <= 11) &&
                                    index < boxes.length - 3,
                            )
                            .map((box, index) => {
                                return (
                                    <Box
                                        key={box.id}
                                        className={styles.gridImageBox}
                                    >
                                        <img
                                            className={`${styles.gridImage} ${
                                                activeIndexes.includes(index)
                                                    ? styles.active
                                                    : ''
                                            }`}
                                            src={box.src}
                                            alt={'gridImage'}
                                        />
                                    </Box>
                                )
                            })}

                    {isXl &&
                        boxes.map((box, index) => {
                            return (
                                <Box
                                    key={box.id}
                                    className={styles.gridImageBox}
                                >
                                    <img
                                        className={`${styles.gridImage} ${
                                            activeIndexes.includes(index)
                                                ? styles.active
                                                : ''
                                        }`}
                                        src={box.src}
                                        alt={'gridImage'}
                                    />
                                </Box>
                            )
                        })}

                    {/* Box content */}
                    <Flex
                        className={styles.gridContentBox}
                        w="100%"
                        h="100%"
                        gridRowStart={isMobile ? 1 : isLg ? 2 : 2}
                        gridRowEnd={isMobile ? 2 : isLg ? 4 : 4}
                        gridColumnStart={isMobile ? 1 : isLg ? 2 : 2}
                        gridColumnEnd={isMobile ? 2 : isLg ? 9 : 12}
                        justifyContent={'center'}
                        alignItems={'center'}
                    >
                        <Flex
                            flexDirection={'column'}
                            justifyContent={'center'}
                            alignItems={'center'}
                            maxW={776}
                        >
                            <h2 className={styles.marcetplaceTitle}>
                                Platform for digital art that will stay.
                            </h2>
                            <h2 className={styles.marcetplaceTitleMobile}>
                                Marketplace for digital art that will stay.
                            </h2>
                            <p className={styles.marcetplaceDesc}>
                                TAEX is a curated digital art marketplace that
                                showcases and co-produces works by leading
                                artists with critical acclaim, selected by
                                curators with academic backgrounds.
                            </p>
                        </Flex>
                    </Flex>
                    {/* Box content */}
                </Grid>
            </ContentContainer>
        </Box>
    )
}
