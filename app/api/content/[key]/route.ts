import { NextResponse } from 'next/server'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

export async function GET(request: Request, { params }: { params: { key: string } }) {
  try {
    const res = await fetch(`${API_URL}/settings/content/${params.key}`, {
      next: { revalidate: 0 } // Don't cache, always get fresh data
    })
    if (!res.ok) throw new Error('Failed to fetch')
    const data = await res.json()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ value: '' }, { status: 200 })
  }
}
