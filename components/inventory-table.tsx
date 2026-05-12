'use client'

import { useState } from 'react'
import { Product } from '@/lib/data'
import { Button } from './ui/button'
import { Search, Filter, Package, AlertTriangle, XCircle } from 'lucide-react'

interface InventoryTableProps {
  products: Product[]
  onSearch: (query: string) => void
  onFilter: (category: string, supplier: string) => void
}

export function InventoryTable({ products, onSearch, onFilter }: InventoryTableProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedSupplier, setSelectedSupplier] = useState('All')

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    onSearch(query)
  }

  const handleFilter = () => {
    onFilter(selectedCategory, selectedSupplier)
  }

  const getStockStatus = (product: Product) => {
    if (product.stock === 0) {
      return { icon: XCircle, color: 'text-red-500', label: 'Out of Stock' }
    }
    if (product.stock <= product.minStock) {
      return { icon: AlertTriangle, color: 'text-yellow-500', label: 'Low Stock' }
    }
    return { icon: Package, color: 'text-green-500', label: 'In Stock' }
  }

  const getStockLevelColor = (stock: number, minStock: number) => {
    if (stock === 0) return 'bg-red-500'
    if (stock <= minStock) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <div className="space-y-4">
      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 p-4 bg-card rounded-lg border">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Accessories">Accessories</option>
            <option value="Lighting">Lighting</option>
          </select>
          <select
            value={selectedSupplier}
            onChange={(e) => setSelectedSupplier(e.target.value)}
            className="px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="All">All Suppliers</option>
            <option value="TechSupply Co.">TechSupply Co.</option>
            <option value="ConnectPro">ConnectPro</option>
            <option value="FurniturePlus">FurniturePlus</option>
            <option value="EcoOffice">EcoOffice</option>
            <option value="BrightLight">BrightLight</option>
            <option value="OrganizeIt">OrganizeIt</option>
          </select>
          <Button onClick={handleFilter} variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-card rounded-lg border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Product
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  SKU
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Stock Level
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Price
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Supplier
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map((product) => {
                const status = getStockStatus(product)
                const StatusIcon = status.icon
                
                return (
                  <tr key={product.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-4">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted-foreground">
                          Min: {product.minStock} | Max: {product.maxStock}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm font-mono">{product.sku}</td>
                    <td className="px-4 py-4 text-sm">{product.category}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span>{product.stock}</span>
                            <span className="text-muted-foreground">{product.maxStock}</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${getStockLevelColor(product.stock, product.minStock)}`}
                              style={{ width: `${Math.min((product.stock / product.maxStock) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <StatusIcon className={`h-4 w-4 ${status.color}`} />
                        <span className="text-sm">{status.label}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm">${product.unitPrice.toFixed(2)}</td>
                    <td className="px-4 py-4 text-sm">{product.supplier}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
