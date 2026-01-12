import { NextResponse } from 'next/server'

/**
 * Telegram Notification API Route
 * 
 * This route sends lead notifications to your Telegram bot.
 * 
 * SETUP INSTRUCTIONS:
 * 1. Create a Telegram bot:
 *    - Message @BotFather on Telegram
 *    - Send /newbot and follow the instructions
 *    - Copy the bot token (looks like: 123456789:ABCdefGHIjklMNOpqrsTUVwxyz)
 * 
 * 2. Get your Chat ID:
 *    - Message @userinfobot on Telegram
 *    - It will reply with your user ID (this is your Chat ID)
 *    - Or create a group, add your bot, and use the group chat ID
 * 
 * 3. Add to your .env file:
 *    TELEGRAM_BOT_TOKEN=your_bot_token_here
 *    TELEGRAM_CHAT_ID=your_chat_id_here
 * 
 * 4. Restart the server after adding env variables
 */

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, phone, tvModel, issue, location } = body

    // Get Telegram credentials from environment variables
    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    // Format the message
    const message = `
🔔 *NEW TV REPAIR LEAD*

👤 *Name:* ${name || 'N/A'}
📱 *Phone:* ${phone || 'N/A'}
📺 *TV Model:* ${tvModel || 'N/A'}
🔧 *Issue:* ${issue || 'N/A'}
📍 *Location:* ${location || 'N/A'}

⏰ *Time:* ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
    `.trim()

    // Check if Telegram is configured
    if (!botToken || botToken === 'YOUR_BOT_TOKEN_HERE' || 
        !chatId || chatId === 'YOUR_CHAT_ID_HERE') {
      // MOCKED RESPONSE - Telegram not configured
      console.log('\n=========================================')
      console.log('📱 TELEGRAM NOTIFICATION (MOCKED)')
      console.log('=========================================')
      console.log('Telegram is not configured yet.')
      console.log('To enable real notifications:')
      console.log('1. Set TELEGRAM_BOT_TOKEN in .env')
      console.log('2. Set TELEGRAM_CHAT_ID in .env')
      console.log('3. Restart the server')
      console.log('\nMessage that would be sent:')
      console.log(message)
      console.log('=========================================\n')

      return NextResponse.json({
        success: true,
        mocked: true,
        message: 'Notification logged (Telegram not configured). Check server console.'
      })
    }

    // Send to Telegram API
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`
    
    const telegramResponse = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown'
      })
    })

    const telegramData = await telegramResponse.json()

    if (!telegramResponse.ok) {
      console.error('Telegram API error:', telegramData)
      return NextResponse.json({
        success: false,
        error: 'Failed to send Telegram notification',
        details: telegramData.description
      }, { status: 500 })
    }

    console.log('✅ Telegram notification sent successfully!')
    return NextResponse.json({
      success: true,
      message: 'Notification sent to Telegram!'
    })

  } catch (error) {
    console.error('Notification error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to send notification'
    }, { status: 500 })
  }
}
