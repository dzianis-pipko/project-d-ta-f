import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    const { query } = req.query

    // Пример данных для Artists
    const allItems = ['Artist 1', 'Artist 2', 'Artist 3', 'Artist 4']

    // Если нет запроса, вернуть все элементы
    if (!query) {
        res.status(200).json({ items: allItems })
        return
    }

    // Фильтрация данных
    const filteredItems = allItems.filter((item) =>
        item.toLowerCase().includes((query as string).toLowerCase()),
    )

    res.status(200).json({ items: filteredItems })
}
