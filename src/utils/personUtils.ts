import { Person } from '@/api/authors'

export const formatPersonName = (
    person: Person,
    translate: (obj: Person, key: keyof Person) => any,
) => {
    const name = translate(person, 'name')
    if (!person.hasOwnProperty('surname')) {
        return name
    }
    const surname = translate(person, 'surname')

    return name + (surname ? ' ' + surname : '')
}

export const getFirstLetter = (
    person: Person,
    translate: (obj: Person, key: keyof Person) => any,
) => {
    let letter = translate(person, 'name')[0]
    if (person.hasOwnProperty('surname') && translate(person, 'surname')) {
        letter = translate(person, 'surname')[0]
    }

    return (letter || '').toUpperCase()
}
