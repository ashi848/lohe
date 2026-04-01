// app/api/wishlist/route.ts
import { NextRequest, NextResponse } from 'next/server'

// ← in-memory wishlist store per user
let userWishlists: { [userId: string]: string[] } = {}

export async function GET(req: NextRequest) {
  const userId = req.nextUrl.searchParams.get('userId')
  if (!userId) return NextResponse.json({ items: [] })

  const items = userWishlists[userId] || []
  return NextResponse.json({ items })  // ← arrow
}

export async function POST(req: NextRequest) {
  const { userId, productId } = await req.json()
  if (!userId || !productId) return NextResponse.json({ error: 'Missing data' }, { status: 400 })

  if (!userWishlists[userId]) userWishlists[userId] = []
  if (!userWishlists[userId].includes(productId)) userWishlists[userId].push(productId)  // ← arrow

  return NextResponse.json({ success: true })
}

export async function DELETE(req: NextRequest) {
  const { userId, productId } = await req.json()
  if (!userId || !productId) return NextResponse.json({ error: 'Missing data' }, { status: 400 })

  userWishlists[userId] = (userWishlists[userId] || []).filter(id => id !== productId)  // ← arrow
  return NextResponse.json({ success: true })
}