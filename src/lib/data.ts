import type { User, Shop, Product, Order, Category } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice', email: 'alice@example.com', avatar: 'user-1', role: 'buyer' },
  { id: 'user-2', name: 'Bob', email: 'bob@example.com', avatar: 'user-2', role: 'seller' },
  { id: 'user-3', name: 'Charlie', email: 'charlie@example.com', avatar: 'user-3', role: 'driver' },
];

export const shops: Shop[] = [
  {
    id: 'shop-1',
    name: 'Green Grocer',
    description: 'Fresh organic produce and local goods.',
    logo: 'logo-1',
    heroImage: 'shop-1-hero',
    category: 'Groceries',
    rating: 4.5,
    contact: { phone: '555-0101', email: 'contact@greengrocer.com', address: '123 Farm Rd, Greenfield' },
  },
  {
    id: 'shop-2',
    name: 'Tech Hub',
    description: 'The latest in gadgets and electronics.',
    logo: 'logo-2',
    heroImage: 'shop-2-hero',
    category: 'Electronics',
    rating: 4.8,
    contact: { phone: '555-0102', email: 'sales@techhub.io', address: '456 Circuit Ave, Silicon City' },
  },
  {
    id: 'shop-3',
    name: 'The Book Nook',
    description: 'A cozy corner for book lovers.',
    logo: 'logo-3',
    heroImage: 'shop-3-hero',
    category: 'Books',
    rating: 4.9,
    contact: { phone: '555-0103', email: 'info@booknook.pub', address: '789 Story Lane, Readerstown' },
  },
  {
    id: 'shop-4',
    name: 'Crumb & Crust',
    description: 'Artisanal breads and pastries, baked daily.',
    logo: 'logo-4',
    heroImage: 'shop-4-hero',
    category: 'Bakery',
    rating: 4.7,
    contact: { phone: '555-0104', email: 'orders@crumbcrust.com', address: '101 Flour St, Kneadington' },
  },
];

export const products: Product[] = [
  // Green Grocer
  { id: 'prod-1', shopId: 'shop-1', name: 'Organic Apples', description: 'Crisp and juicy, straight from the orchard.', price: 3.99, image: 'product-1', inventory: 100 },
  { id: 'prod-2', shopId: 'shop-1', name: 'Fresh Carrots', description: 'A bunch of vibrant, sweet carrots.', price: 2.49, image: 'product-4', inventory: 80 },
  
  // Tech Hub
  { id: 'prod-3', shopId: 'shop-2', name: 'Smartphone X', description: 'The latest generation smartphone with a stunning display.', price: 999.99, image: 'product-2', inventory: 50 },
  { id: 'prod-4', shopId: 'shop-2', name: 'Wireless Headphones', description: 'Immersive sound with noise-cancellation.', price: 199.99, image: 'product-5', inventory: 75 },

  // The Book Nook
  { id: 'prod-5', shopId: 'shop-3', name: 'The Last Adventure', description: 'A thrilling fantasy epic.', price: 18.50, image: 'product-3', inventory: 120 },
  { id: 'prod-6', shopId: 'shop-3', name: 'Cooking for Beginners', description: 'Master the kitchen with these simple recipes.', price: 25.00, image: 'product-3', inventory: 60 },

  // Crumb & Crust
  { id: 'prod-7', shopId: 'shop-4', name: 'Sourdough Loaf', description: 'Classic tangy sourdough with a perfect crust.', price: 7.50, image: 'product-6', inventory: 40 },
  { id: 'prod-8', shopId: 'shop-4', name: 'Chocolate Croissant', description: 'Flaky pastry filled with rich dark chocolate.', price: 4.50, image: 'product-6', inventory: 90 },
];

export const orders: Order[] = [
  {
    id: 'order-1',
    buyerId: 'user-1',
    shopId: 'shop-1',
    driverId: 'user-3',
    items: [{ productId: 'prod-1', quantity: 2, price: 3.99 }],
    total: 7.98,
    status: 'Delivered',
    orderDate: '2023-10-26T10:00:00Z',
    deliveryAddress: '456 Oak Ave, Apt 2B, Townsville',
  },
  {
    id: 'order-2',
    buyerId: 'user-1',
    shopId: 'shop-2',
    driverId: 'user-3',
    items: [{ productId: 'prod-4', quantity: 1, price: 199.99 }],
    total: 199.99,
    status: 'Out for Delivery',
    orderDate: '2023-10-27T11:30:00Z',
    deliveryAddress: '456 Oak Ave, Apt 2B, Townsville',
  },
  {
    id: 'order-3',
    buyerId: 'user-1',
    shopId: 'shop-4',
    items: [{ productId: 'prod-7', quantity: 1, price: 7.50 }, { productId: 'prod-8', quantity: 2, price: 4.50 }],
    total: 16.50,
    status: 'Preparing',
    orderDate: '2023-10-28T09:00:00Z',
    deliveryAddress: '456 Oak Ave, Apt 2B, Townsville',
  },
    {
    id: 'order-4',
    buyerId: 'user-2',
    shopId: 'shop-3',
    items: [{ productId: 'prod-5', quantity: 1, price: 18.50 }],
    total: 18.50,
    status: 'Confirmed',
    orderDate: '2023-10-28T12:00:00Z',
    deliveryAddress: '789 Pine St, Cityville',
  },
];
