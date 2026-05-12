export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  supplier: string;
  lastRestocked: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Mouse',
    sku: 'WM-001',
    category: 'Electronics',
    stock: 45,
    minStock: 10,
    maxStock: 100,
    unitPrice: 29.99,
    supplier: 'TechSupply Co.',
    lastRestocked: '2024-05-10',
    status: 'in-stock'
  },
  {
    id: '2',
    name: 'Mechanical Keyboard',
    sku: 'KB-002',
    category: 'Electronics',
    stock: 8,
    minStock: 15,
    maxStock: 50,
    unitPrice: 89.99,
    supplier: 'TechSupply Co.',
    lastRestocked: '2024-05-08',
    status: 'low-stock'
  },
  {
    id: '3',
    name: 'USB-C Hub',
    sku: 'HUB-003',
    category: 'Electronics',
    stock: 0,
    minStock: 20,
    maxStock: 80,
    unitPrice: 49.99,
    supplier: 'ConnectPro',
    lastRestocked: '2024-05-01',
    status: 'out-of-stock'
  },
  {
    id: '4',
    name: 'Office Chair',
    sku: 'CHR-004',
    category: 'Furniture',
    stock: 12,
    minStock: 5,
    maxStock: 25,
    unitPrice: 199.99,
    supplier: 'FurniturePlus',
    lastRestocked: '2024-05-09',
    status: 'in-stock'
  },
  {
    id: '5',
    name: 'Standing Desk',
    sku: 'DSK-005',
    category: 'Furniture',
    stock: 3,
    minStock: 8,
    maxStock: 20,
    unitPrice: 499.99,
    supplier: 'FurniturePlus',
    lastRestocked: '2024-05-05',
    status: 'low-stock'
  },
  {
    id: '6',
    name: 'Laptop Stand',
    sku: 'LST-006',
    category: 'Accessories',
    stock: 67,
    minStock: 25,
    maxStock: 100,
    unitPrice: 39.99,
    supplier: 'EcoOffice',
    lastRestocked: '2024-05-11',
    status: 'in-stock'
  },
  {
    id: '7',
    name: 'Monitor Arm',
    sku: 'MON-007',
    category: 'Accessories',
    stock: 18,
    minStock: 10,
    maxStock: 40,
    unitPrice: 79.99,
    supplier: 'EcoOffice',
    lastRestocked: '2024-05-07',
    status: 'in-stock'
  },
  {
    id: '8',
    name: 'Webcam HD',
    sku: 'CAM-008',
    category: 'Electronics',
    stock: 22,
    minStock: 15,
    maxStock: 60,
    unitPrice: 69.99,
    supplier: 'TechSupply Co.',
    lastRestocked: '2024-05-10',
    status: 'in-stock'
  },
  {
    id: '9',
    name: 'Desk Lamp',
    sku: 'LMP-009',
    category: 'Lighting',
    stock: 35,
    minStock: 20,
    maxStock: 70,
    unitPrice: 34.99,
    supplier: 'BrightLight',
    lastRestocked: '2024-05-09',
    status: 'in-stock'
  },
  {
    id: '10',
    name: 'Cable Management Kit',
    sku: 'CMK-010',
    category: 'Accessories',
    stock: 5,
    minStock: 12,
    maxStock: 50,
    unitPrice: 19.99,
    supplier: 'OrganizeIt',
    lastRestocked: '2024-05-06',
    status: 'low-stock'
  }
];

export const categories = ['All', 'Electronics', 'Furniture', 'Accessories', 'Lighting'];
export const suppliers = ['All', 'TechSupply Co.', 'ConnectPro', 'FurniturePlus', 'EcoOffice', 'BrightLight', 'OrganizeIt'];
