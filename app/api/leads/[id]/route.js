import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// PUT - Update lead status
export async function PUT(request, { params }) {
  try {
    const { id } = params
    const body = await request.json()
    const { status } = body

    if (!status || !['new', 'done'].includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status. Must be "new" or "done"' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('leads')
      .update({ status, updatedAt: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Supabase update error:', error)
      return NextResponse.json({ error: 'Failed to update lead' }, { status: 500 })
    }

    if (!data) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true, lead: data })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE - Delete a lead
export async function DELETE(request, { params }) {
  try {
    const { id } = params

    const { error } = await supabase
      .from('leads')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Supabase delete error:', error)
      return NextResponse.json({ error: 'Failed to delete lead' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
