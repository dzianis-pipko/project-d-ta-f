import React, { createContext, useContext, useState } from 'react'

interface SpoilerContextType {
    activeSpoilerId: string | null
    setActiveSpoilerId: (id: string | null) => void
}

const SpoilerContext = createContext<SpoilerContextType | undefined>(undefined)

export const SpoilerProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [activeSpoilerId, setActiveSpoilerId] = useState<string | null>(null)

    return (
        <SpoilerContext.Provider
            value={{ activeSpoilerId, setActiveSpoilerId }}
        >
            {children}
        </SpoilerContext.Provider>
    )
}

export const useSpoilerContext = () => {
    const context = useContext(SpoilerContext)
    if (!context) {
        throw new Error(
            'useSpoilerContext must be used within a SpoilerProvider',
        )
    }
    return context
}
