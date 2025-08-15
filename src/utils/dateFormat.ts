export const dateFormat = (isoDate: string): string => {
    const date = new Date(isoDate)
    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }
    const formattedDate = date.toLocaleDateString('en-US', options)
    return formattedDate
}

export const formatDateRangeYears = (
    dateFrom: string,
    dateTo: string,
): string => {
    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }

    const fromDate = new Date(dateFrom)
    const toDate = new Date(dateTo)

    const fromFormatted = fromDate.toLocaleDateString('en-US', options)
    const toFormatted = toDate.toLocaleDateString('en-US', options)

    return `${fromFormatted} — ${toFormatted}`
}

export const formatDateRange = (dateFrom: string, dateTo: string): string => {
    const options: Intl.DateTimeFormatOptions = {
        day: 'numeric',
        month: 'long',
    }

    const fromDate = new Date(dateFrom)
    const toDate = new Date(dateTo)

    const fromFormatted = fromDate.toLocaleDateString('en-GB', options)
    const toFormatted = toDate.toLocaleDateString('en-GB', options)

    return `${fromFormatted} - ${toFormatted}`
}

export const formatSchedule = (
    dateFrom: string = '',
    dateTo: string = '',
    daysOff: string[] = [],
): string => {
    const daysOfWeek = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
    ]

    const startDate = new Date(dateFrom)
    const endDate = new Date(dateTo)

    const startDay = daysOfWeek[startDate.getUTCDay()]
    const endDay = daysOfWeek[endDate.getUTCDay()]

    const formatTime = (date: Date): string => {
        const hours = date.getHours()
        const minutes = date.getMinutes()
        const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
        const ampm = hours >= 12 ? 'pm' : 'am'
        const formattedHours = hours % 12 === 0 ? 12 : hours % 12

        return `${formattedHours}:${formattedMinutes} ${ampm}`
    }

    const timeFrom = formatTime(startDate)
    const timeTo = formatTime(endDate)

    const closedDays = daysOff
        .map((day) => day.charAt(0).toUpperCase() + day.slice(1))
        .join(', ')

    const closedText = daysOff.length > 0 ? `${closedDays} closed` : ''

    return `${startDay} to ${endDay} ${timeFrom} - ${timeTo}\n${closedText}`
}

export function formatDate(dateString: string): string {
    const date = new Date(dateString)

    const day = date.getUTCDate()

    const monthNames = [
        'JANUARY',
        'FEBRUARY',
        'MARCH',
        'APRIL',
        'MAY',
        'JUNE',
        'JULY',
        'AUGUST',
        'SEPTEMBER',
        'OCTOBER',
        'NOVEMBER',
        'DECEMBER',
    ]
    const month = monthNames[date.getUTCMonth()]

    const year = date.getUTCFullYear()

    const hours = date.getUTCHours().toString().padStart(2, '0')
    const minutes = date.getUTCMinutes().toString().padStart(2, '0')

    return `${day} ${month} ${year} • ${hours}:${minutes}`
}
