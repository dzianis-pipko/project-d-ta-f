import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    const { query } = req.query

    // Пример данных для Curators
    const allItems = ['Curator 1', 'Curator 2', 'Curator 3', 'Curator 4']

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
