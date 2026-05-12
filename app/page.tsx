'use client'

import { useState, useEffect } from 'react'
import { mockProducts, Product } from '@/lib/data'
import { InventoryTable } from '@/components/inventory-table'
import { AIChat } from '@/components/ai-chat'
import { Button } from '@/components/ui/button'
import { Package, TrendingUp, AlertTriangle, Users, BarChart3, Menu, X } from 'lucide-react'

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedSupplier, setSelectedSupplier] = useState('All')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Simple authentication (hardcoded for demo)
  useEffect(() => {
    // In a real app, this would check actual authentication
    setIsAuthenticated(true)
  }, [])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    filterProducts(query, selectedCategory, selectedSupplier)
  }

  const handleFilter = (category: string, supplier: string) => {
    setSelectedCategory(category)
    setSelectedSupplier(supplier)
    filterProducts(searchQuery, category, supplier)
  }

  const filterProducts = (query: string, category: string, supplier: string) => {
    let filtered = mockProducts

    if (query) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.sku.toLowerCase().includes(query.toLowerCase())
      )
    }

    if (category !== 'All') {
      filtered = filtered.filter(product => product.category === category)
    }

    if (supplier !== 'All') {
      filtered = filtered.filter(product => product.supplier === supplier)
    }

    setFilteredProducts(filtered)
  }

  // Simulate real-time stock updates
  useEffect(() => {
    const interval = setInterval(() => {
      setProducts(prevProducts => 
        prevProducts.map(product => ({
          ...product,
          stock: Math.max(0, product.stock + Math.floor(Math.random() * 3) - 1)
        }))
      )
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [])

  // Calculate statistics
  const totalProducts = products.length
  const totalValue = products.reduce((sum, product) => sum + (product.stock * product.unitPrice), 0)
  const lowStockItems = products.filter(product => product.stock <= product.minStock).length
  const outOfStockItems = products.filter(product => product.stock === 0).length

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="bg-card p-8 rounded-lg border w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center">ERP Dashboard</h1>
          <p className="text-muted-foreground mb-6 text-center">
            Demo authentication - click to continue
          </p>
          <Button 
            onClick={() => setIsAuthenticated(true)} 
            className="w-full"
          >
            Enter Dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
              <h1 className="text-xl font-semibold ml-2 md:ml-0">ERP Inventory Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground hidden sm:block">
                {new Date().toLocaleDateString()}
              </span>
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground text-sm font-medium">A</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-card p-6 rounded-lg border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Products</p>
                  <p className="text-2xl font-bold">{totalProducts}</p>
                </div>
                <Package className="h-8 w-8 text-primary" />
              </div>
            </div>
            
            <div className="bg-card p-6 rounded-lg border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">${totalValue.toFixed(0)}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </div>
            
            <div className="bg-card p-6 rounded-lg border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Low Stock Items</p>
                  <p className="text-2xl font-bold text-yellow-500">{lowStockItems}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-yellow-500" />
              </div>
            </div>
            
            <div className="bg-card p-6 rounded-lg border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Out of Stock</p>
                  <p className="text-2xl font-bold text-red-500">{outOfStockItems}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-red-500" />
              </div>
            </div>
          </div>

          {/* Inventory Table */}
          <InventoryTable
            products={filteredProducts}
            onSearch={handleSearch}
            onFilter={handleFilter}
          />
        </div>
      </main>

      {/* AI Chat Sidebar */}
      <AIChat products={products} />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
