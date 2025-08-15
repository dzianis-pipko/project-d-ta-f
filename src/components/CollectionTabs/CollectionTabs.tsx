import { useState } from 'react'
import style from './CollectionTabs.module.scss'
import { Box, Flex } from '@chakra-ui/react'
// import { CollectionArrow } from '@/assets'
// import Link from 'next/link'
import { PressSection } from '../AboutPageComponents/PressSection/PressSection'
import { tabs } from './const'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { FilterNavBar } from '../FilterNavBar/FilterNavBar'
import SidebarFilters from '../SidebarFilters/SidebarFilters'
import Spoiler from '../Spoiler/Spoiler'
import { Checkbox } from '@/ui/Checkbox'
import { Tag } from '@/ui/Tag'
/* import { Price } from '@/ui/Price' */
import { CollectionContent } from '@/pages/collection/components/CollectionContent'
import { CollectionTokens, FiltersResponse } from '@/api/collections'
import { CollectionFormValues } from '@/pages/collections/index.page'
import { UseFormRegister } from 'react-hook-form'
import { ICollection } from '@/api/collection'
import { ArrowDown } from '@/assets'

// import { Tooltip } from '@/ui/Tooltip/Tooltip'

/* import { Price } from '@/ui/Price' */

interface ICollectionTabsProps {
    curatorsSelectionTokens: { tokens: CollectionTokens[] }
    tab: number
    handleChangeTab: (index: number) => void
    register: UseFormRegister<CollectionFormValues>
    filters: FiltersResponse | null
    formValues: CollectionFormValues
    isLoading: boolean
    collectionData: ICollection
    expanded: boolean
    handleShowLess: () => void
    handleShowMore: () => void
    isVisibleButton: boolean
}

// const apiEndpoint = '/api/filterSearch'

const CollectionTabs = ({
    tab,
    handleChangeTab,
    register,
    filters,
    formValues,
    isLoading,
    collectionData,
    curatorsSelectionTokens,
    expanded,
    handleShowLess,
    handleShowMore,
    isVisibleButton,
}: ICollectionTabsProps) => {
    const { isMobile } = useBreakpoints()
    const [isMenuOpen, setIsMenuOpen] = useState(!isMobile)
    const [isGrid, setIsGrid] = useState(true)
    // const [searchTerm, setSearchTerm] = useState('')
    // const [items, setItems] = useState<string[]>([])
    // const [allItems, setAllItems] = useState<string[]>([])
    // const [isFocused, setIsFocused] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen((prevState) => !prevState)
    }

    const handleViewChange = (isGridView: boolean) => {
        setIsGrid(isGridView)
    }

    // const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const term = e.target.value
    //     setSearchTerm(term)
    //
    //     if (term.trim() === '') {
    //         setItems(allItems)
    //         return
    //     }
    //
    //     try {
    //         const response = await fetch(`${apiEndpoint}?query=${term}`)
    //         const data = await response.json()
    //
    //         if (data && Array.isArray(data.items)) {
    //             setItems(data.items)
    //         } else {
    //             console.warn('Unexpected response format:', data)
    //         }
    //     } catch (error) {
    //         console.error('Error data:', error)
    //     }
    // }

    // const fetchItems = useCallback(async () => {
    //     try {
    //         const response = await fetch(apiEndpoint)
    //         const data = await response.json()
    //
    //         if (data && Array.isArray(data.items)) {
    //             setAllItems(data.items)
    //             setItems(data.items)
    //         } else {
    //             console.warn('Unexpected response format:', data)
    //         }
    //     } catch (error) {
    //         console.error('Error data:', error)
    //     }
    // }, [])

    // useEffect(() => {
    //     fetchItems()
    // }, [fetchItems])

    return (
        <div className={style.tabs}>
            <ul className={style.head}>
                {tabs.map((item, index) => (
                    <li
                        key={item.id}
                        onClick={() => handleChangeTab(index)}
                        className={tab === index ? style.active : ''}
                    >
                        {item.title}
                    </li>
                ))}
            </ul>
            {tab === 0 && (
                <div className={style.overviewContainer}>
                    <div className={style.overview}>
                        <ul className={style.overviewList}>
                            <li className={style.overviewItem}>
                                <h6>ABOUT THE COLLECTION</h6>
                                <ul>
                                    <li>{collectionData.about}</li>
                                </ul>
                            </li>
                            <li className={style.overviewItem}>
                                <h6>CURATORIAL STATEMENT</h6>
                                <ul>
                                    <li>{collectionData.statement}</li>
                                </ul>
                            </li>
                        </ul>
                        {/*//TODO Пока неизвестно*/}
                        {/*<div className={style.overviewInfo}>*/}
                        {/*   */}
                        {/*    <div className={style.overviewRoyalties}>*/}
                        {/*        <span className={style.overviewRoyaltiesTitle}>*/}
                        {/*            ROYALTIES*/}
                        {/*        </span>*/}
                        {/*        <ul className={style.royaltiesList}>*/}
                        {/*            {royalties.map((item, index) => (*/}
                        {/*                <li*/}
                        {/*                    key={index}*/}
                        {/*                    className={style.royaltiesItem}*/}
                        {/*                >*/}
                        {/*                    <span>*/}
                        {/*                        {item.title}*/}
                        {/*                        <Tooltip placement="bottom-end">*/}
                        {/*                            <Tooltip.Trigger>*/}
                        {/*                                <IconButton*/}
                        {/*                                    aria-label="Menu Button"*/}
                        {/*                                    size="lg"*/}
                        {/*                                    mr={2}*/}
                        {/*                                    icon={<Question />}*/}
                        {/*                                />*/}
                        {/*                            </Tooltip.Trigger>*/}
                        {/*                            <Tooltip.Content>*/}
                        {/*                                When you buy an artwork*/}
                        {/*                                on Primary Sale, both*/}
                        {/*                                the artist and TAEX*/}
                        {/*                                receive percentage from*/}
                        {/*                                the listed price.*/}
                        {/*                            </Tooltip.Content>*/}
                        {/*                        </Tooltip>*/}
                        {/*                    </span>*/}
                        {/*                    <ul>*/}
                        {/*                        {item.list.map(*/}
                        {/*                            (item, index) => (*/}
                        {/*                                <li key={index}>*/}
                        {/*                                    <p>{item.title}</p>*/}
                        {/*                                    <p>*/}
                        {/*                                        {item.quantity}*/}
                        {/*                                    </p>*/}
                        {/*                                </li>*/}
                        {/*                            ),*/}
                        {/*                        )}*/}
                        {/*                    </ul>*/}
                        {/*                </li>*/}
                        {/*            ))}*/}
                        {/*        </ul>*/}
                        {/*    </div>*/}
                        {/*    <div className={style.overviewEtherscan}>*/}
                        {/*        <span>ETHERSCAN</span>*/}
                        {/*        <Link href="#">*/}
                        {/*            Contract*/}
                        {/*            <Tooltip placement="bottom-end">*/}
                        {/*                <Tooltip.Trigger>*/}
                        {/*                    <IconButton*/}
                        {/*                        aria-label="Menu Button"*/}
                        {/*                        size="lg"*/}
                        {/*                        mr={2}*/}
                        {/*                        icon={<CollectionArrow />}*/}
                        {/*                    />*/}
                        {/*                </Tooltip.Trigger>*/}
                        {/*                <Tooltip.Content>*/}
                        {/*                    When you buy an artwork on Primary*/}
                        {/*                    Sale, both the artist and TAEX*/}
                        {/*                    receive percentage from the listed*/}
                        {/*                    price.*/}
                        {/*                </Tooltip.Content>*/}
                        {/*            </Tooltip>*/}
                        {/*        </Link>*/}
                        {/*    </div>*/}
                        {/*</div>*/}
                    </div>
                    <PressSection collectionData={collectionData} />
                </div>
            )}
            {tab === 1 && (
                <>
                    <FilterNavBar
                        onClick={toggleMenu}
                        isMenuOpen={isMenuOpen}
                        onViewChange={handleViewChange}
                        isGridView={isGrid}
                        isArtwork
                    />
                    <Box width={'100%'}>
                        <Flex width={'100%'}>
                            <SidebarFilters
                                isOpen={isMenuOpen}
                                isOpenCahge={toggleMenu}
                                register={register}
                            >
                                <Spoiler title="STATUS" register={register}>
                                    {({ register }: any) => (
                                        <Flex
                                            flexDirection={'column'}
                                            gap={'8px'}
                                        >
                                            {filters?.status
                                                .filter(
                                                    (status) =>
                                                        status !==
                                                        'Uninitialized',
                                                )
                                                .map((status) => (
                                                    <Checkbox
                                                        key={status}
                                                        label={status}
                                                        register={register}
                                                        name={`status.${status}`}
                                                    />
                                                ))}
                                        </Flex>
                                    )}
                                </Spoiler>
                                {/*    <Flex
                                    w={'100%'}
                                    h={1}
                                    backgroundColor={'#D8D8D8'}
                                />
                                <Spoiler title="PRICE" register={register}>
                                    {({ register }: any) => (
                                        <Price register={register} />
                                    )}
                                </Spoiler> */}
                                <Flex
                                    w={'100%'}
                                    h={1}
                                    backgroundColor={'#D8D8D8'}
                                />
                                <Spoiler title="CURRENCY" register={register}>
                                    {({ register }: any) => (
                                        <Flex gap={'16px'}>
                                            {filters?.currency.map(
                                                (currency, index) =>
                                                    index === 1 ? null : (
                                                        <Checkbox
                                                            key={currency}
                                                            label={currency}
                                                            register={register}
                                                            name={`currency.${currency}`}
                                                        />
                                                    ),
                                            )}
                                        </Flex>
                                    )}
                                </Spoiler>
                                <Flex
                                    w={'100%'}
                                    h={1}
                                    backgroundColor={'#D8D8D8'}
                                />
                                {/*     <Spoiler title="ATTRIBUTES" register={register}>
                                    {({ _register }: any) => (
                                        <Flex
                                            flexDirection={'column'}
                                            gap={'8px'}
                                        >
                                            <Flex
                                                width={'100%'}
                                                h={34}
                                                pt={8}
                                                pb={8}
                                                pl={16}
                                                pr={16}
                                                alignItems={'center'}
                                                border={1}
                                                borderColor={'#D8D8D8'}
                                                borderStyle={'solid'}
                                                borderRadius={100}
                                            >
                                                {!isFocused && (
                                                    <Flex mr={10}>
                                                        <ArtistSearch />
                                                    </Flex>
                                                )}
                                                <input
                                                    type="text"
                                                    value={searchTerm}
                                                    onChange={handleSearch}
                                                    placeholder="Search"
                                                    className={
                                                        style.inputSearch
                                                    }
                                                    onFocus={() =>
                                                        setIsFocused(true)
                                                    }
                                                    onBlur={() =>
                                                        setIsFocused(false)
                                                    }
                                                />
                                                {isFocused && (
                                                    <Flex ml={10}>
                                                        <ArtistSearch />
                                                    </Flex>
                                                )}
                                            </Flex>
                                            <ul
                                                className={
                                                    style.traitPropertyUl
                                                }
                                            >
                                                {items.map((item, index) => {
                                                    if (!true) {
                                                        return (
                                                            <li key={index}>
                                                                {item}
                                                            </li>
                                                        )
                                                    }
                                                })}
                                                <li>
                                                    <Spoiler
                                                        register={register}
                                                        isItem={true}
                                                        title="Trait"
                                                    >
                                                        {({
                                                            register,
                                                        }: any) => (
                                                            <Flex
                                                                flexDirection={
                                                                    'column'
                                                                }
                                                                gap={'8px'}
                                                            >
                                                                <Checkbox
                                                                    label="Property"
                                                                    register={
                                                                        register
                                                                    }
                                                                    name="sale"
                                                                    isTrait={
                                                                        true
                                                                    }
                                                                />
                                                                <Checkbox
                                                                    label="Property"
                                                                    register={
                                                                        register
                                                                    }
                                                                    name="sale"
                                                                    isTrait={
                                                                        true
                                                                    }
                                                                />
                                                                <Checkbox
                                                                    label="Property"
                                                                    register={
                                                                        register
                                                                    }
                                                                    name="sale"
                                                                    isTrait={
                                                                        true
                                                                    }
                                                                />
                                                            </Flex>
                                                        )}
                                                    </Spoiler>
                                                </li>
                                                <li>
                                                    <Spoiler
                                                        register={register}
                                                        isItem={true}
                                                        title="Trait"
                                                    >
                                                        {({
                                                            register,
                                                        }: any) => (
                                                            <Flex
                                                                flexDirection={
                                                                    'column'
                                                                }
                                                                gap={'8px'}
                                                            >
                                                                <Checkbox
                                                                    label="Property"
                                                                    register={
                                                                        register
                                                                    }
                                                                    name="sale"
                                                                    isTrait={
                                                                        true
                                                                    }
                                                                />
                                                                <Checkbox
                                                                    label="Property"
                                                                    register={
                                                                        register
                                                                    }
                                                                    name="sale"
                                                                    isTrait={
                                                                        true
                                                                    }
                                                                />
                                                                <Checkbox
                                                                    label="Property"
                                                                    register={
                                                                        register
                                                                    }
                                                                    name="sale"
                                                                    isTrait={
                                                                        true
                                                                    }
                                                                />
                                                            </Flex>
                                                        )}
                                                    </Spoiler>
                                                </li>
                                            </ul>
                                        </Flex>
                                    )}
                                </Spoiler> */}
                                {/*    <Flex
                                    w={'100%'}
                                    h={1}
                                    backgroundColor={'#D8D8D8'}
                                /> */}

                                <Spoiler title="GENRES" register={register}>
                                    {({ register }) => (
                                        <Flex flexWrap="wrap" gap="8px">
                                            {filters?.genre.map((genre) => (
                                                <Tag
                                                    key={genre}
                                                    name={genre}
                                                    isSelected={
                                                        formValues?.genre?.includes(
                                                            genre,
                                                        ) || false
                                                    }
                                                    register={register}
                                                />
                                            ))}
                                        </Flex>
                                    )}
                                </Spoiler>
                                <Flex
                                    w={'100%'}
                                    h={1}
                                    backgroundColor={'#D8D8D8'}
                                />

                                <Spoiler title="MEDIA" register={register}>
                                    {({ register }: any) => (
                                        <Flex
                                            flexDirection={'column'}
                                            gap={'8px'}
                                        >
                                            {filters?.media.map((media) => (
                                                <Checkbox
                                                    key={media}
                                                    label={media}
                                                    register={register}
                                                    name={`media.${media}`}
                                                />
                                            ))}
                                        </Flex>
                                    )}
                                </Spoiler>

                                <Flex
                                    w={'100%'}
                                    h={1}
                                    backgroundColor={'#D8D8D8'}
                                />

                                <Spoiler title="EDITIONS" register={register}>
                                    {({ register }: any) => (
                                        <Flex
                                            flexDirection={'column'}
                                            gap={'8px'}
                                        >
                                            {filters?.edition.map((edition) => (
                                                <Checkbox
                                                    key={edition}
                                                    label={edition}
                                                    register={register}
                                                    name={`editions.${edition}`}
                                                />
                                            ))}
                                        </Flex>
                                    )}
                                </Spoiler>
                            </SidebarFilters>

                            {isLoading ? (
                                <Flex
                                    flex={1}
                                    justify="center"
                                    align="center"
                                    minH="400px"
                                    width={'100%'}
                                >
                                    <Box
                                        position="relative"
                                        width="100%"
                                        height="100%"
                                        opacity={0.7}
                                    >
                                        <Box
                                            position="absolute"
                                            top="0"
                                            left="0"
                                            right="0"
                                            bottom="0"
                                            backgroundColor="rgba(255, 255, 255, 0.8)"
                                            zIndex="1"
                                        />
                                        <Flex flexDirection={'column'}>
                                            <CollectionContent
                                                tokens={
                                                    curatorsSelectionTokens.tokens
                                                }
                                                isGrid={isGrid}
                                                isMenuOpen={isMenuOpen}
                                            />
                                            {isVisibleButton && (
                                                <Flex
                                                    justifyContent="center"
                                                    mt="20px"
                                                    mb="20px"
                                                >
                                                    <Flex
                                                        justifyContent="center"
                                                        mt="20px"
                                                    >
                                                        <button
                                                            className={
                                                                style.showMoreBtn
                                                            }
                                                            onClick={
                                                                expanded
                                                                    ? handleShowLess
                                                                    : handleShowMore
                                                            }
                                                        >
                                                            <span>
                                                                {expanded
                                                                    ? 'Show Less'
                                                                    : 'Show More'}
                                                            </span>
                                                            <div
                                                                style={{
                                                                    width: '24px',
                                                                    height: '24px',
                                                                    display:
                                                                        'flex',
                                                                    justifyContent:
                                                                        'center',
                                                                    alignItems:
                                                                        'center',
                                                                    transform:
                                                                        expanded
                                                                            ? 'rotate(180deg)'
                                                                            : 'rotate(0deg)',
                                                                    transition:
                                                                        'transform 0.3s ease',
                                                                }}
                                                            >
                                                                <ArrowDown />
                                                            </div>
                                                        </button>
                                                    </Flex>
                                                </Flex>
                                            )}
                                        </Flex>
                                    </Box>
                                </Flex>
                            ) : curatorsSelectionTokens.tokens.length === 0 ? (
                                <Flex
                                    flex={1}
                                    w={'100%'}
                                    justify={'center'}
                                    pt={'128px'}
                                    pb={'128px'}
                                >
                                    <Box fontSize={'18px'} textAlign={'center'}>
                                        Sorry, there are no results for these
                                        selected parameters
                                    </Box>
                                </Flex>
                            ) : (
                                <Flex flexDirection={'column'} width={`100%`}>
                                    <CollectionContent
                                        tokens={curatorsSelectionTokens.tokens}
                                        isGrid={isGrid}
                                        isMenuOpen={isMenuOpen}
                                    />
                                    {isVisibleButton && (
                                        <Flex
                                            justifyContent="center"
                                            mt="20px"
                                            mb="20px"
                                        >
                                            <Flex
                                                justifyContent="center"
                                                mt="20px"
                                            >
                                                <button
                                                    className={
                                                        style.showMoreBtn
                                                    }
                                                    onClick={
                                                        expanded
                                                            ? handleShowLess
                                                            : handleShowMore
                                                    }
                                                >
                                                    <span>
                                                        {expanded
                                                            ? 'Show Less'
                                                            : 'Show More'}
                                                    </span>
                                                    <div
                                                        style={{
                                                            width: '24px',
                                                            height: '24px',
                                                            display: 'flex',
                                                            justifyContent:
                                                                'center',
                                                            alignItems:
                                                                'center',
                                                            transform: expanded
                                                                ? 'rotate(180deg)'
                                                                : 'rotate(0deg)',
                                                            transition:
                                                                'transform 0.3s ease',
                                                        }}
                                                    >
                                                        <ArrowDown />
                                                    </div>
                                                </button>
                                            </Flex>
                                        </Flex>
                                    )}
                                </Flex>
                            )}
                        </Flex>
                    </Box>
                </>
            )}
            {/*//TODO Activity Progress.............*/}
            {/*{tab === 2 && (*/}
            {/*    <div className={style.activityContainer}>*/}
            {/*        <FilterNavBar*/}
            {/*            onClick={toggleMenu}*/}
            {/*            isMenuOpen={isMenuOpen}*/}
            {/*            onViewChange={handleViewChange}*/}
            {/*            isGridView={isGrid}*/}
            {/*            showFilters={false}*/}
            {/*            isActivity={true}*/}
            {/*        />*/}
            {/*        <Box width={'100%'}>*/}
            {/*            <Flex width={'100%'}>*/}
            {/*                <SidebarFilters*/}
            {/*                    isOpen={isMenuOpen}*/}
            {/*                    isOpenCahge={toggleMenu}*/}
            {/*                    register={register}*/}
            {/*                >*/}
            {/*                    <Spoiler title="STATUS" register={register}>*/}
            {/*                        {({ register }: any) => (*/}
            {/*                            <Flex*/}
            {/*                                flexDirection={'column'}*/}
            {/*                                gap={'8px'}*/}
            {/*                            >*/}
            {/*                                <Checkbox*/}
            {/*                                    label="Sale"*/}
            {/*                                    register={register}*/}
            {/*                                    name="sale"*/}
            {/*                                />*/}
            {/*                                <Checkbox*/}
            {/*                                    label="List"*/}
            {/*                                    register={register}*/}
            {/*                                    name="list"*/}
            {/*                                />*/}
            {/*                                <Checkbox*/}
            {/*                                    label="Transfer"*/}
            {/*                                    register={register}*/}
            {/*                                    name="transfer"*/}
            {/*                                />*/}
            {/*                            </Flex>*/}
            {/*                        )}*/}
            {/*                    </Spoiler>*/}
            {/*                    <Flex*/}
            {/*                        w={'100%'}*/}
            {/*                        h={1}*/}
            {/*                        backgroundColor={'#D8D8D8'}*/}
            {/*                    />*/}
            {/*                    <Spoiler title="ATTRIBUTES" register={register}>*/}
            {/*                        {({ _register }: any) => (*/}
            {/*                            <Flex*/}
            {/*                                flexDirection={'column'}*/}
            {/*                                gap={'8px'}*/}
            {/*                            >*/}
            {/*                                <Flex*/}
            {/*                                    width={'100%'}*/}
            {/*                                    h={34}*/}
            {/*                                    pt={8}*/}
            {/*                                    pb={8}*/}
            {/*                                    pl={16}*/}
            {/*                                    pr={16}*/}
            {/*                                    alignItems={'center'}*/}
            {/*                                    border={1}*/}
            {/*                                    borderColor={'#D8D8D8'}*/}
            {/*                                    borderStyle={'solid'}*/}
            {/*                                    borderRadius={100}*/}
            {/*                                >*/}
            {/*                                    {!isFocused && (*/}
            {/*                                        <Flex mr={10}>*/}
            {/*                                            <ArtistSearch />*/}
            {/*                                        </Flex>*/}
            {/*                                    )}*/}
            {/*                                    <input*/}
            {/*                                        type="text"*/}
            {/*                                        value={searchTerm}*/}
            {/*                                        onChange={handleSearch}*/}
            {/*                                        placeholder="Search"*/}
            {/*                                        className={*/}
            {/*                                            style.inputSearch*/}
            {/*                                        }*/}
            {/*                                        onFocus={() =>*/}
            {/*                                            setIsFocused(true)*/}
            {/*                                        }*/}
            {/*                                        onBlur={() =>*/}
            {/*                                            setIsFocused(false)*/}
            {/*                                        }*/}
            {/*                                    />*/}
            {/*                                    {isFocused && (*/}
            {/*                                        <Flex ml={10}>*/}
            {/*                                            <ArtistSearch />*/}
            {/*                                        </Flex>*/}
            {/*                                    )}*/}
            {/*                                </Flex>*/}
            {/*                                <ul*/}
            {/*                                    className={*/}
            {/*                                        style.traitPropertyUl*/}
            {/*                                    }*/}
            {/*                                >*/}
            {/*                                    {items.map((item, index) => {*/}
            {/*                                        if (!true) {*/}
            {/*                                            return (*/}
            {/*                                                <li key={index}>*/}
            {/*                                                    {item}*/}
            {/*                                                </li>*/}
            {/*                                            )*/}
            {/*                                        }*/}
            {/*                                    })}*/}
            {/*                                    <li>*/}
            {/*                                        <Spoiler*/}
            {/*                                            isItem={true}*/}
            {/*                                            title="Trait"*/}
            {/*                                            register={register}*/}
            {/*                                        >*/}
            {/*                                            {({*/}
            {/*                                                register,*/}
            {/*                                            }: any) => (*/}
            {/*                                                <Flex*/}
            {/*                                                    flexDirection={*/}
            {/*                                                        'column'*/}
            {/*                                                    }*/}
            {/*                                                    gap={'8px'}*/}
            {/*                                                >*/}
            {/*                                                    <Checkbox*/}
            {/*                                                        label="Property"*/}
            {/*                                                        register={*/}
            {/*                                                            register*/}
            {/*                                                        }*/}
            {/*                                                        name="sale"*/}
            {/*                                                        isTrait={*/}
            {/*                                                            true*/}
            {/*                                                        }*/}
            {/*                                                    />*/}
            {/*                                                    <Checkbox*/}
            {/*                                                        label="Property"*/}
            {/*                                                        register={*/}
            {/*                                                            register*/}
            {/*                                                        }*/}
            {/*                                                        name="sale"*/}
            {/*                                                        isTrait={*/}
            {/*                                                            true*/}
            {/*                                                        }*/}
            {/*                                                    />*/}
            {/*                                                    <Checkbox*/}
            {/*                                                        label="Property"*/}
            {/*                                                        register={*/}
            {/*                                                            register*/}
            {/*                                                        }*/}
            {/*                                                        name="sale"*/}
            {/*                                                        isTrait={*/}
            {/*                                                            true*/}
            {/*                                                        }*/}
            {/*                                                    />*/}
            {/*                                                </Flex>*/}
            {/*                                            )}*/}
            {/*                                        </Spoiler>*/}
            {/*                                    </li>*/}
            {/*                                    <li>*/}
            {/*                                        <Spoiler*/}
            {/*                                            isItem={true}*/}
            {/*                                            title="Trait"*/}
            {/*                                            register={register}*/}
            {/*                                        >*/}
            {/*                                            {({*/}
            {/*                                                register,*/}
            {/*                                            }: any) => (*/}
            {/*                                                <Flex*/}
            {/*                                                    flexDirection={*/}
            {/*                                                        'column'*/}
            {/*                                                    }*/}
            {/*                                                    gap={'8px'}*/}
            {/*                                                >*/}
            {/*                                                    <Checkbox*/}
            {/*                                                        label="Property"*/}
            {/*                                                        register={*/}
            {/*                                                            register*/}
            {/*                                                        }*/}
            {/*                                                        name="sale"*/}
            {/*                                                        isTrait={*/}
            {/*                                                            true*/}
            {/*                                                        }*/}
            {/*                                                    />*/}
            {/*                                                    <Checkbox*/}
            {/*                                                        label="Property"*/}
            {/*                                                        register={*/}
            {/*                                                            register*/}
            {/*                                                        }*/}
            {/*                                                        name="sale"*/}
            {/*                                                        isTrait={*/}
            {/*                                                            true*/}
            {/*                                                        }*/}
            {/*                                                    />*/}
            {/*                                                    <Checkbox*/}
            {/*                                                        label="Property"*/}
            {/*                                                        register={*/}
            {/*                                                            register*/}
            {/*                                                        }*/}
            {/*                                                        name="sale"*/}
            {/*                                                        isTrait={*/}
            {/*                                                            true*/}
            {/*                                                        }*/}
            {/*                                                    />*/}
            {/*                                                </Flex>*/}
            {/*                                            )}*/}
            {/*                                        </Spoiler>*/}
            {/*                                    </li>*/}
            {/*                                </ul>*/}
            {/*                            </Flex>*/}
            {/*                        )}*/}
            {/*                    </Spoiler>*/}
            {/*                </SidebarFilters>*/}

            {/*                <Flex w={'100%'} flexDirection={'column'}>*/}
            {/*                    {activityData.map((item) => (*/}
            {/*                        <ActivityItem key={item.id} {...item} />*/}
            {/*                    ))}*/}
            {/*                </Flex>*/}

            {/*                /!* activityData *!/*/}

            {/*                /!* <ul className={style.activityList}>*/}
            {/*                {activityList.map((item) => (*/}
            {/*                    <li*/}
            {/*                        key={item.id}*/}
            {/*                        className={style.activityItem}*/}
            {/*                    >*/}
            {/*                        <div className={style.activityStatus}>*/}
            {/*                            {item.statusIcon}*/}
            {/*                            {item.statusText}*/}
            {/*                        </div>*/}
            {/*                        <div className={style.activityInfo}>*/}
            {/*                            <div*/}
            {/*                                className={*/}
            {/*                                    style.activityInfoImg*/}
            {/*                                }*/}
            {/*                            >*/}
            {/*                                <img*/}
            {/*                                    src={item.img.src}*/}
            {/*                                    alt={item.title}*/}
            {/*                                />*/}
            {/*                            </div>*/}
            {/*                            <div*/}
            {/*                                className={*/}
            {/*                                    style.activityInfoText*/}
            {/*                                }*/}
            {/*                            >*/}
            {/*                                <h6>{item.title}</h6>*/}
            {/*                                <p>{item.date}</p>*/}
            {/*                            </div>*/}
            {/*                        </div>*/}
            {/*                        <p className={style.activityPrice}>*/}
            {/*                            {item.price}*/}
            {/*                        </p>*/}
            {/*                    </li>*/}
            {/*                ))}*/}
            {/*            </ul> *!/*/}
            {/*            </Flex>*/}
            {/*        </Box>*/}
            {/*    </div>*/}
            {/*)}*/}
        </div>
    )
}

export default CollectionTabs
