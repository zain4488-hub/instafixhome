import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { v4 as uuidv4 } from 'uuid'

// GET all leads
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('createdAt', { ascending: false })

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 })
    }

    return NextResponse.json(data || [])
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST new lead
export async function POST(request) {
  try {
    const body = await request.json()
    const { name, phone, tvModel, issue, location } = body

    // Validate required fields
    if (!name || !phone || !tvModel || !issue || !location) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Create lead object
    const lead = {
      id: uuidv4(),
      name,
      phone,
      tvModel,
      issue,
      location,
      status: 'new',
      createdAt: new Date().toISOString()
    }

    // Insert into Supabase
    const { data, error } = await supabase
      .from('leads')
      .insert([lead])
      .select()
      .single()

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json({ error: 'Failed to save lead' }, { status: 500 })
    }

    // Trigger Telegram notification (async, don't wait)
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
      fetch(`${baseUrl}/api/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead)
      }).catch(err => console.log('Telegram notification error (non-blocking):', err))
    } catch (notifyError) {
      // Don't fail the lead creation if notification fails
      console.log('Telegram notification error (non-blocking):', notifyError)
    }

    return NextResponse.json({ success: true, lead: data }, { status: 201 })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
