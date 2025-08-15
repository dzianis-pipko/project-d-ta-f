import useBreakpoints from '../../utils/hooks/useBreakpoints'
import { useCallback, useMemo } from 'react'
import { TokenCard } from '../../pages/drop/components/TokenCard'

export const TokensList = ({ tokens = [] }) => {
    const { isXl, isSm, isXs } = useBreakpoints()
    const colCount = isXl ? 2 : isSm || isXs ? 1 : 2
    const tokenRows = useMemo(
        () =>
            tokens.reduce(
                (rows, key, index) =>
                    (index % colCount === 0
                        ? rows.push([key])
                        : rows[rows.length - 1].push(key)) && rows,
                [],
            ),
        [colCount, tokens],
    )

    const renderToken = useCallback((token) => {
        return (
            <div
                key={token.id}
                style={{
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'flex-end',
                    paddingBottom: '16px',
                    width: '100%',
                }}
            >
                <TokenCard
                    token={token}
                    style={{
                        flex: 1,
                    }}
                />
            </div>
        )
    }, [])

    return (
        <div>
            {tokenRows.map((row, index) => (
                <div
                    key={index}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
                        gap: '16px',
                    }}
                >
                    {row.map((i) => renderToken(i, index))}
                </div>
            ))}
        </div>
    )
}
