export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'buyer' | 'seller' | 'driver';
};

export type Category = 'Groceries' | 'Electronics' | 'Books' | 'Bakery' | 'Clothing';

export type Shop = {
  id: string;
  name: string;
  description: string;
  logo: string;
  heroImage: string;
  category: Category;
  rating: number;
  contact: {
    phone: string;
    email: string;
    address: string;
  };
};

export type Product = {
  id: string;
  shopId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  inventory: number;
};

export type OrderStatus = 'Pending' | 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export type Order = {
  id: string;
  buyerId: string;
  shopId: string;
  driverId?: string;
  items: { productId: string; quantity: number; price: number }[];
  total: number;
  status: OrderStatus;
  orderDate: string;
  deliveryAddress: string;
};

export type Message = {
  id: string;
  orderId: string;
  fromId: string;
  toId: string;
  content: string;
  timestamp: string;
};
