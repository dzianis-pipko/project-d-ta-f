export function setTokenValue(value) {
    localStorage.setItem('token', value)
}

export function getTokenValue() {
    return localStorage.getItem('token')
}

export function removeTokenValue() {
    return localStorage.removeItem('token')
}
