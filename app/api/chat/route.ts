import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message, inventoryData } = await request.json()

    // In a real implementation, you would call Claude API here
    // For demo purposes, we'll return a simulated response
    const response = generateAIResponse(message, inventoryData)

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500 }
    )
  }
}

function generateAIResponse(message: string, inventoryData: any[]): string {
  const lowerMessage = message.toLowerCase()
  
  if (lowerMessage.includes('low stock') || lowerMessage.includes('out of stock')) {
    const lowStockProducts = inventoryData.filter((p: any) => p.stock <= p.minStock)
    return `I found ${lowStockProducts.length} products with low stock:\n\n${lowStockProducts.map((p: any) => 
      `• ${p.name} (${p.stock} units remaining)`
    ).join('\n')}\n\nWould you like me to suggest reorder quantities?`
  }
  
  if (lowerMessage.includes('total value') || lowerMessage.includes('inventory value')) {
    const totalValue = inventoryData.reduce((sum: number, p: any) => sum + (p.stock * p.unitPrice), 0)
    return `The total inventory value is $${totalValue.toFixed(2)}.\n\nThis is based on ${inventoryData.length} products with current stock levels.`
  }
  
  if (lowerMessage.includes('category')) {
    const categories = [...new Set(inventoryData.map((p: any) => p.category))]
    return `Your inventory includes ${categories.length} categories:\n\n${categories.map((cat: string) => {
      const catProducts = inventoryData.filter((p: any) => p.category === cat)
      const totalStock = catProducts.reduce((sum: number, p: any) => sum + p.stock, 0)
      return `• ${cat}: ${catProducts.length} products, ${totalStock} total units`
    }).join('\n')}`
  }
  
  if (lowerMessage.includes('supplier')) {
    const suppliers = [...new Set(inventoryData.map((p: any) => p.supplier))]
    return `You work with ${suppliers.length} suppliers:\n\n${suppliers.map((sup: string) => {
      const supProducts = inventoryData.filter((p: any) => p.supplier === sup)
      return `• ${sup}: ${supProducts.length} products`
    }).join('\n')}`
  }
  
  return `I can help you with inventory analysis. Try asking about:\n• Low stock items\n• Total inventory value\n• Product categories\n• Supplier information\n• Specific product details`
}
