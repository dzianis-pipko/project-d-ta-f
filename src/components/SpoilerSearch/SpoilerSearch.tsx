import React, { useCallback, useEffect, useRef, useState } from 'react'
import styles from './SpoilerSearch.module.scss'
import {
    ArrowDownFilter,
    ArtistSearch,
    CrossMenuIcon,
    InputCross,
    LogoIconRed,
} from '@/assets'
import cn from 'classnames'
import { Flex, IconButton } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import clsx from 'clsx'
import { useRouter } from 'next/router'
import { Artist, Person } from '@/api/authors'
import { CollectionFormValues } from '@/pages/collections/index.page'
import {
    Control,
    useFormContext,
    UseFormRegister,
    useWatch,
} from 'react-hook-form'
import { useSpoilerContext } from './SpoilerContext'

type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

interface SpoilerSearchProps {
    title: string
    data?: (Artist | Person | string)[]
    register?: UseFormRegister<CollectionFormValues>
    name: 'artists' | 'curators' | 'sortby'
    control?: Control<CollectionFormValues>
    formValues?: DeepPartial<CollectionFormValues>
}

type DataItem = Artist | Person | string

const SpoilerSearch: React.FC<SpoilerSearchProps> = ({
    title,
    data,
    name,
    control,
}) => {
    const { activeSpoilerId, setActiveSpoilerId } = useSpoilerContext()
    const [searchTerm, setSearchTerm] = useState('')
    const [filteredData, setFilteredData] = useState<DataItem[]>([])
    const buttonRef = useRef<HTMLDivElement>(null)
    const { isXs, isSm, isMd, isLg, isXl } = useBreakpoints()
    const router = useRouter()
    const formContext = useFormContext<CollectionFormValues>()
    const { setValue } = formContext || {}

    const selectedValues =
        useWatch({
            control,
            name: name,
            defaultValue: [],
        }) || []

    const classNameIconExpanded = cn(styles.icon, {
        [styles.expanded]: activeSpoilerId === name,
    })

    const expanded = activeSpoilerId === name

    const toggleSpoiler = () => {
        if (expanded) {
            setActiveSpoilerId(null)
        } else {
            setActiveSpoilerId(name)
        }
    }

    const isOpenChange = () => {
        if (expanded) {
            setActiveSpoilerId(null)
        } else {
            setActiveSpoilerId(name)
        }
    }

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const term = e.target.value
        setSearchTerm(term)

        if (!data) return

        if (term.trim() === '') {
            setFilteredData(data)
            return
        }

        const filtered = data.filter((item) => {
            const itemName = typeof item === 'string' ? item : item.name
            return itemName.toLowerCase().includes(term.toLowerCase())
        })
        setFilteredData(filtered)
    }

    const getSelectedNames = () => {
        if (!data) return ''
        return data
            .filter((item) => {
                const itemId =
                    typeof item === 'string' ? item : item.id.toString()
                return selectedValues.includes(itemId)
            })
            .map((item) => (typeof item === 'string' ? item : item.name))
            .join(', ')
    }

    const clearSelection = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (setValue) {
            setValue(name, [], {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
            })
        }
        setSearchTerm('')
    }

    const handleItemClick = (item: DataItem) => {
        if (!control) return

        const itemId = typeof item === 'string' ? item : item.id.toString()

        if (name === 'sortby') {
            if (selectedValues.includes(itemId)) {
                setValue?.(name, [], {
                    shouldValidate: true,
                    shouldDirty: true,
                    shouldTouch: true,
                })
            } else {
                setValue?.(name, [itemId], {
                    shouldValidate: true,
                    shouldDirty: true,
                    shouldTouch: true,
                })
            }
        } else {
            if (!selectedValues.includes(itemId)) {
                setValue?.(name, [...selectedValues, itemId], {
                    shouldValidate: true,
                    shouldDirty: true,
                    shouldTouch: true,
                })
            } else {
                setValue?.(
                    name,
                    selectedValues.filter((id) => id !== itemId),
                    {
                        shouldValidate: true,
                        shouldDirty: true,
                        shouldTouch: true,
                    },
                )
            }
        }
    }

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setActiveSpoilerId(null)
            }
        }

        if (expanded) {
            document.addEventListener('mousedown', handleClickOutside)
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [expanded, setActiveSpoilerId])

    const handleExpandedChange = useCallback(() => {
        if (isSm) {
            if (typeof document !== 'undefined') {
                document.body.style.overflow = expanded ? 'hidden' : 'initial'
            }
        }
    }, [isSm, expanded])

    useEffect(() => {
        if (data) {
            setFilteredData(data)
        }
    }, [data])

    useEffect(() => {
        handleExpandedChange()
    }, [handleExpandedChange])

    return (
        <div
            className={clsx(
                styles.spoilerContainer,
                name === 'artists' && styles.artists,
                name === 'curators' && styles.curators,
                expanded ? styles.containerExpanded : '',
            )}
        >
            <div
                ref={buttonRef}
                className={clsx(
                    styles.spoilerButton,
                    expanded ? styles.expanded : '',
                )}
                onClick={toggleSpoiler}
            >
                {(isXs && expanded) || (isSm && expanded) ? (
                    <div
                        className={clsx(
                            styles.mobileContainer,
                            styles['light'],
                        )}
                    >
                        <div
                            onClick={(e) => {
                                e.stopPropagation()
                                router.push('/')
                                isOpenChange()
                            }}
                        >
                            <LogoIconRed />
                        </div>

                        <IconButton
                            aria-label="Menu Button"
                            size="lg"
                            mr={2}
                            icon={<CrossMenuIcon />}
                            onClick={(e) => {
                                e.stopPropagation()
                                isOpenChange()
                            }}
                        />
                    </div>
                ) : null}
                <div
                    className={clsx(
                        styles.header,
                        name === 'sortby' && styles.headerSort,
                    )}
                >
                    <span className={styles.headerTitle}>{title}</span>
                    {(isXs && !expanded) ||
                    (isSm && !expanded) ||
                    isMd ||
                    isLg ||
                    isXl ? (
                        <span className={classNameIconExpanded}>
                            <ArrowDownFilter />
                        </span>
                    ) : null}
                </div>
                {expanded && (
                    <div
                        className={styles.content}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {name !== 'sortby' && (
                            <Flex
                                width={'100%'}
                                pt={8}
                                pb={8}
                                alignItems={'center'}
                                borderBottom={1}
                                borderBottomColor={'#D8D8D8'}
                                borderBottomStyle={'solid'}
                                position="relative"
                            >
                                <Flex mr={10}>
                                    <ArtistSearch />
                                </Flex>
                                <input
                                    type="text"
                                    value={
                                        selectedValues.length > 0
                                            ? getSelectedNames()
                                            : searchTerm
                                    }
                                    onChange={handleSearch}
                                    placeholder="Search"
                                    className={styles.input}
                                    readOnly={selectedValues.length > 0}
                                />
                                {selectedValues.length > 0 && (
                                    <IconButton
                                        aria-label="Clear selection"
                                        icon={<InputCross />}
                                        size="sm"
                                        right={2}
                                        onClick={clearSelection}
                                    />
                                )}
                            </Flex>
                        )}

                        <ul
                            className={clsx(styles.list, {
                                [styles.sortList]: name === 'sortby',
                            })}
                        >
                            {filteredData.map((item, index) => {
                                const itemId =
                                    typeof item === 'string'
                                        ? item
                                        : item.id.toString()
                                const itemName =
                                    typeof item === 'string'
                                        ? item
                                        : name === 'curators'
                                          ? `${item.name}`
                                          : `${item.name} ${item.surname}`
                                const selected = selectedValues.includes(itemId)

                                return (
                                    <li
                                        key={index}
                                        className={cn(styles.listItem, {
                                            [styles.selected]: selected,
                                        })}
                                        onClick={() => handleItemClick(item)}
                                    >
                                        {itemName}
                                    </li>
                                )
                            })}
                            {(!filteredData || filteredData.length === 0) && (
                                <li className={styles.listItemNotFound}>
                                    Not found
                                </li>
                            )}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    )
}

export default SpoilerSearch
