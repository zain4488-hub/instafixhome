import { NextResponse } from 'next/server'

// POST - Admin authentication
export async function POST(request) {
  try {
    const body = await request.json()
    const { password } = body

    // Get admin password from environment variable
    // Default password is 'instafix2024' - CHANGE THIS IN PRODUCTION!
    const adminPassword = process.env.ADMIN_PASSWORD || 'instafix2024'

    if (!password) {
      return NextResponse.json(
        { error: 'Password is required' },
        { status: 400 }
      )
    }

    if (password === adminPassword) {
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json(
        { error: 'Invalid password' },
        { status: 401 }
      )
    }
  } catch (error) {
    console.error('Auth error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}
