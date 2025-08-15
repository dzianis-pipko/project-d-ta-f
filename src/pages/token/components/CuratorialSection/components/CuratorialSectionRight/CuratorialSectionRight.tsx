import { LinkRightIcon, TooltipIcon } from '@/assets'
import { Box, Flex } from '@chakra-ui/react'
import Link from 'next/link'
import styles from './CuratorialSectionRight.module.scss'
import { useState } from 'react'

const CuratorialSectionRight = () => {
    const [isVisiblePrimary, setIsVisiblePrimary] = useState(false)
    const [isVisibleSecondary, setIsVisibleSecondary] = useState(false)

    return (
        <div className={styles.curatorialRightContent}>
            {/* section */}
            <Flex gap={32} justifyContent={'space-between'} width={'100%'}>
                <h3 className={styles.curatorialAlfaTitle}>TRAITS</h3>
                <Flex flexDirection={'column'} gap={8} width={'100%'}>
                    {/* item */}
                    <Flex flexDirection={'column'} gap={8} width={'100%'}>
                        <Flex>
                            <h4 className={styles.curatorialTitle}>Trait</h4>
                        </Flex>
                        <Flex
                            width={'100%'}
                            justifyContent={'space-between'}
                            alignItems={'center'}
                            gap={8}
                        >
                            <p className={styles.curatorialText}>Property</p>
                            <span className={styles.curatorialText}>5%</span>
                        </Flex>
                    </Flex>
                    {/* item */}
                    <Flex flexDirection={'column'} gap={8} width={'100%'}>
                        <Flex width={'100%'}>
                            <h4 className={styles.curatorialTitle}>Trait</h4>
                        </Flex>
                        <Flex
                            width={'100%'}
                            justifyContent={'space-between'}
                            alignItems={'center'}
                            gap={8}
                        >
                            <p className={styles.curatorialText}>Property</p>
                            <span className={styles.curatorialText}>4%</span>
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
            <Box w={'100%'} h={1} background={'#F2F2F2'}></Box>
            {/* section */}
            <Flex gap={32} justifyContent={'space-between'} width={'100%'}>
                <h3 className={styles.curatorialAlfaTitle}>ROYALTIES</h3>
                <Flex flexDirection={'column'} gap={8} width={'100%'}>
                    {/* item */}
                    <Flex
                        className={styles.tooltipContainer}
                        flexDirection={'column'}
                        gap={8}
                        width={'100%'}
                    >
                        <Flex
                            width={'100%'}
                            justifyContent={'flex-start'}
                            alignItems={'center'}
                            gap={8}
                            onMouseEnter={() => setIsVisiblePrimary(true)}
                            onMouseLeave={() => setIsVisiblePrimary(false)}
                        >
                            <h4 className={styles.curatorialTitle}>
                                Primary Sale
                            </h4>
                            <TooltipIcon />
                        </Flex>
                        {isVisiblePrimary && (
                            <div className={styles.tooltip}>
                                <p>
                                    When you buy an artwork on Primary Sale,
                                    both the artist and TAEX receive percentage
                                    from the listed price.
                                </p>
                            </div>
                        )}
                        <Flex width={'100%'} flexDirection={'column'} gap={9}>
                            <Flex
                                width={'100%'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                                gap={8}
                            >
                                <p className={styles.curatorialText}>Artist</p>
                                <span className={styles.curatorialText}>
                                    85%
                                </span>
                            </Flex>
                            <Flex
                                width={'100%'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                                gap={8}
                            >
                                <p className={styles.curatorialText}>TAEX</p>
                                <span className={styles.curatorialText}>
                                    15%
                                </span>
                            </Flex>
                        </Flex>
                    </Flex>
                    {/* item */}
                    <Flex
                        className={styles.tooltipContainer}
                        flexDirection={'column'}
                        gap={8}
                        width={'100%'}
                    >
                        <Flex
                            width={'100%'}
                            justifyContent={'flex-start'}
                            alignItems={'center'}
                            gap={8}
                            onMouseEnter={() => setIsVisibleSecondary(true)}
                            onMouseLeave={() => setIsVisibleSecondary(false)}
                        >
                            <h4 className={styles.curatorialTitle}>
                                Secondary Sale
                            </h4>
                            <TooltipIcon />
                        </Flex>
                        {isVisibleSecondary && (
                            <div className={styles.tooltip}>
                                <p>
                                    When you buy an artwork on Secondary Sale,
                                    both the artist and TAEX receive percentage
                                    from the listed price.
                                </p>
                            </div>
                        )}

                        <Flex width={'100%'} flexDirection={'column'} gap={9}>
                            <Flex
                                width={'100%'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                                gap={8}
                            >
                                <p className={styles.curatorialText}>Artist</p>
                                <span className={styles.curatorialText}>
                                    5%
                                </span>
                            </Flex>
                            <Flex
                                width={'100%'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                                gap={8}
                            >
                                <p className={styles.curatorialText}>TAEX</p>
                                <span className={styles.curatorialText}>
                                    5%
                                </span>
                            </Flex>
                        </Flex>
                    </Flex>
                </Flex>
            </Flex>
            <Box w={'100%'} h={1} background={'#F2F2F2'}></Box>
            {/* section */}
            <Flex gap={32} justifyContent={'space-between'} width={'100%'}>
                <h3 className={styles.curatorialAlfaTitle}>ETHERSCAN</h3>
                <Flex flexDirection={'column'} gap={8} width={'100%'}>
                    <Link href={'#'}>
                        <Flex
                            justifyContent={'flex-end'}
                            gap={8}
                            alignItems={'center'}
                            pr={6}
                        >
                            <h4 className={styles.curatorialTitle}>Contract</h4>
                            <LinkRightIcon />
                        </Flex>
                    </Link>
                </Flex>
            </Flex>
            {/* section */}
        </div>
    )
}

export default CuratorialSectionRight
