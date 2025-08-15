import { useContext } from 'react'
import { BreakpointsData } from '@/context/breakpointsContext'

function useBreakpoints() {
    const context = useContext(BreakpointsData)

    return {
        ...context,
    }
}

export default useBreakpoints
