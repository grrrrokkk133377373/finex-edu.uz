import { type NextRequest, NextResponse } from "next/server"

interface FormData {
  answers: string[]
  fullName: string
  phoneNumber: string
  location: string
}

const questions = [
  "Moliyaviy maqsadlaringiz qanday?",
  "Oylik daromadingiz qancha?",
  "Investitsiya tajribangiz bormi?",
  "Qaysi sohalarga qiziqasiz?",
  "Risk darajangiz qanday?",
  "Ta'lim olish uchun qancha vaqt ajrata olasiz?",
  "Qaysi ta'lim formatini afzal ko'rasiz?",
  "Moliyaviy bilimlaringiz darajasi?",
  "Qaysi tillarda ta'lim olishni xohlaysiz?",
  "Kursdan kutgan natijangiz?",
]

export async function POST(request: NextRequest) {
  try {
    const formData: FormData = await request.json()

    // Validate required fields
    if (!formData.fullName || !formData.phoneNumber) {
      return NextResponse.json({ error: "Ism va telefon raqam majburiy" }, { status: 400 })
    }

    // Format message for Telegram
    let message = `🎓 *FinEx Education - Yangi Ariza*\n\n`
    message += `👤 *Ism:* ${formData.fullName}\n`
    message += `📞 *Telefon:* ${formData.phoneNumber}\n`
    message += `📍 *Joylashuv:* ${formData.location}\n\n`
    message += `📋 *Javoblar:*\n`

    formData.answers.forEach((answer, index) => {
      if (answer) {
        message += `${index + 1}. ${questions[index]}\n`
        message += `   ✅ ${answer}\n\n`
      }
    })

    message += `⏰ *Vaqt:* ${new Date().toLocaleString("uz-UZ")}`

    // Send to Telegram Bot
    const botToken = '7737654344:AAGRqOU2z3VjsmyBpcpi9vp42yHi_EMe664'
    const chatId = 5715390364

    if (!botToken || !chatId) {
      console.error("Telegram credentials not configured")
      return NextResponse.json({ error: "Server konfiguratsiyasi xatosi" }, { status: 500 })
    }

    const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "Markdown",
      }),
    })

    if (!telegramResponse.ok) {
      const errorData = await telegramResponse.json()
      console.error("Telegram API error:", errorData)
      throw new Error("Telegram yuborishda xatolik")
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Form submission error:", error)
    return NextResponse.json({ error: "Server xatosi yuz berdi" }, { status: 500 })
  }
}
