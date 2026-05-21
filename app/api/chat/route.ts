import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message, inventoryData } = await request.json()

    // Call Google Gemini API with real AI
    const response = await callGeminiAPI(message, inventoryData)

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    )
  }
}

async function callGeminiAPI(message: string, inventoryData: any[]): Promise<string> {
  const apiKey = process.env.GOOGLE_AI_API_KEY

  if (!apiKey) {
    return 'API key not configured. Please add GOOGLE_AI_API_KEY to environment variables.'
  }

  // Prepare inventory context for the AI
  const inventoryContext = JSON.stringify(inventoryData, null, 2)

  const prompt = `You are an ERP inventory assistant. Answer the user's question about this inventory data concisely and helpfully.

Inventory Data:
${inventoryContext}

User Question: ${message}

Provide a clear, actionable response. If relevant, mention specific products, quantities, or recommendations.`

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      }
    )

    if (!response.ok) {
      const error = await response.json()
      console.error('Gemini API error:', error)
      return 'Unable to process your request. Please try again.'
    }

    const data = await response.json()
    const aiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text

    if (!aiResponse) {
      return 'Unable to generate a response. Please try again.'
    }

    return aiResponse
  } catch (error) {
    console.error('Gemini API call failed:', error)
    return 'Unable to connect to AI service. Please try again.'
  }
}