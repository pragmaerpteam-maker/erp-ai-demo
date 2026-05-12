'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Send, MessageCircle, X, Bot, User } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface AIChatProps {
  products: any[]
}

export function AIChat({ products }: AIChatProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI inventory assistant. I can help you analyze stock levels, find products, and provide insights about your inventory. What would you like to know?',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate AI response (in real app, this would call Claude API)
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue, products)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1000)
  }

  const generateAIResponse = (query: string, products: any[]): string => {
    const lowerQuery = query.toLowerCase()
    
    if (lowerQuery.includes('low stock') || lowerQuery.includes('out of stock')) {
      const lowStockProducts = products.filter(p => p.stock <= p.minStock)
      return `I found ${lowStockProducts.length} products with low stock:\n\n${lowStockProducts.map(p => 
        `• ${p.name} (${p.stock} units remaining)`
      ).join('\n')}\n\nWould you like me to suggest reorder quantities?`
    }
    
    if (lowerQuery.includes('total value') || lowerQuery.includes('inventory value')) {
      const totalValue = products.reduce((sum, p) => sum + (p.stock * p.unitPrice), 0)
      return `The total inventory value is $${totalValue.toFixed(2)}.\n\nThis is based on ${products.length} products with current stock levels.`
    }
    
    if (lowerQuery.includes('category')) {
      const categories = [...new Set(products.map(p => p.category))]
      return `Your inventory includes ${categories.length} categories:\n\n${categories.map(cat => {
        const catProducts = products.filter(p => p.category === cat)
        const totalStock = catProducts.reduce((sum, p) => sum + p.stock, 0)
        return `• ${cat}: ${catProducts.length} products, ${totalStock} total units`
      }).join('\n')}`
    }
    
    if (lowerQuery.includes('supplier')) {
      const suppliers = [...new Set(products.map(p => p.supplier))]
      return `You work with ${suppliers.length} suppliers:\n\n${suppliers.map(sup => {
        const supProducts = products.filter(p => p.supplier === sup)
        return `• ${sup}: ${supProducts.length} products`
      }).join('\n')}`
    }
    
    return `I can help you with inventory analysis. Try asking about:\n• Low stock items\n• Total inventory value\n• Product categories\n• Supplier information\n• Specific product details`
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="rounded-full w-14 h-14 bg-primary hover:bg-primary/90 shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[600px] bg-card border rounded-lg shadow-xl z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center space-x-2">
          <Bot className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">AI Inventory Assistant</h3>
        </div>
        <Button
          onClick={() => setIsOpen(false)}
          variant="ghost"
          size="icon"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-2 ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
            )}
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground ml-auto'
                  : 'bg-muted'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.content}</p>
              <p className="text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
            {message.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <User className="h-4 w-4 text-secondary-foreground" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Bot className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="bg-muted p-3 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about your inventory..."
            className="flex-1 px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-sm"
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            size="icon"
            disabled={isLoading || !inputValue.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
