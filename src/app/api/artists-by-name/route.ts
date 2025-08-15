// src/app/api/artists-by-name/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const response = await fetch(
            'https://taex.opserver.store/api/artists-by-name',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'User-Agent': 'insomnia/2023.5.8',
                },
                body: JSON.stringify(body),
            },
        )

        if (!response.ok) {
            throw new Error(`Error: ${response.statusText}`)
        }

        const data = await response.json()
        return NextResponse.json(data, { status: response.status })
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch data from external API' },
            { status: 500 },
        )
    }
}
