import styles from './FilterNavBar.module.scss'
import React from 'react'
import { Box, Flex } from '@chakra-ui/react'
import { FilterButton } from '@/components/Buttons/FilterButton/FilterButton'
import { ListAndGridButtons } from '@/components/Buttons/ListAndGridButtons/ListAndGridButtons'
import SpoilerSearch from '@/components/SpoilerSearch/SpoilerSearch'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import cn from 'classnames'
import { Artist, Person } from '@/api/authors'
import { Control, UseFormRegister } from 'react-hook-form'
import { CollectionFormValues } from '@/pages/collections/index.page'
import { SpoilerProvider } from '../SpoilerSearch/SpoilerContext'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'

type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

interface IFilterNavBarProps {
    onClick: () => void
    isMenuOpen: boolean
    onViewChange: (isGridView: boolean) => void
    isGridView: boolean
    showSwitch?: boolean
    showFilters?: boolean
    isCollections?: boolean
    isActivity?: boolean
    artists?: Artist[]
    curators?: Person[]
    sortBy?: string[]
    register?: UseFormRegister<CollectionFormValues>
    control?: Control<CollectionFormValues>
    formValues?: DeepPartial<CollectionFormValues>
    isArtwork?: boolean
}

const FilterNavBar = ({
    onClick,
    isMenuOpen,
    onViewChange,
    isGridView,
    showSwitch = true,
    showFilters = true,
    isArtwork = false,
    isCollections,
    isActivity,
    artists,
    curators,
    register,
    // sortBy,
    control,
}: IFilterNavBarProps) => {
    const { isMobile } = useBreakpoints()

    const filterNavBarContent = () => {
        return (
            <Flex
                pb={!showSwitch ? 0 : 32}
                className={cn(
                    styles.filterWrapper,
                    isActivity ? styles.filterWrapperActivity : '',
                )}
                w={'100%'}
                justifyContent={'space-between'}
                alignItems={'center'}
                border={!showSwitch ? 'unset' : undefined}
            >
                {showSwitch && (
                    <FilterButton onClick={onClick} isMenuOpen={isMenuOpen} />
                )}
                {showFilters && (
                    <Flex
                        gap={isMobile ? 16 : 32}
                        marginLeft={!showSwitch ? 'auto' : undefined}
                    >
                        {!isArtwork && (
                            <Flex position={'relative'}>
                                <Flex
                                    gap={isMobile ? 8 : 24}
                                    position={'absolute'}
                                    top={isMobile ? -2 : -4}
                                    right={0}
                                >
                                    {isCollections ? (
                                        <>
                                            <SpoilerSearch
                                                title="Artist"
                                                data={artists}
                                                register={register}
                                                control={control}
                                                name="artists"
                                            />
                                            <SpoilerSearch
                                                title="Curator"
                                                data={curators}
                                                register={register}
                                                control={control}
                                                name="curators"
                                            />
                                        </>
                                    ) : (
                                        <>
                                            <SpoilerSearch
                                                title="Artist"
                                                data={artists}
                                                register={register}
                                                control={control}
                                                name="artists"
                                            />
                                            <SpoilerSearch
                                                title="Curator"
                                                data={curators}
                                                register={register}
                                                control={control}
                                                name="curators"
                                            />
                                            {/*<SpoilerSearch*/}
                                            {/*    title="Sort by"*/}
                                            {/*    data={sortBy}*/}
                                            {/*    register={register}*/}
                                            {/*    control={control}*/}
                                            {/*    name="sortby"*/}
                                            {/*/>*/}
                                            {/*<div className={styles.filterShare}>*/}
                                            {/*    <IconButton*/}
                                            {/*        icon={<FilterIcon />}*/}
                                            {/*        aria-label="Filter"*/}
                                            {/*    />*/}
                                            {/*    Share*/}
                                            {/*</div>*/}
                                        </>
                                    )}
                                </Flex>
                            </Flex>
                        )}

                        <ListAndGridButtons
                            onViewChange={onViewChange}
                            isGridView={isGridView}
                        />
                    </Flex>
                )}
            </Flex>
        )
    }

    return (
        <Box mb={!showSwitch ? 0 : 64}>
            <SpoilerProvider>
                {isCollections && (
                    <ContentContainer>{filterNavBarContent()}</ContentContainer>
                )}
                {!isCollections && <>{filterNavBarContent()}</>}
            </SpoilerProvider>
        </Box>
    )
}

export { FilterNavBar }
