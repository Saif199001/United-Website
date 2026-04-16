export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: string;
  discount_price?: string;
  image: string;
  category: Category;
  stock: number;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  image?: string;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total_price: number;
}

export interface User {
  id: number;
  username: string;
  email: string;
}

export interface Order {
  id: number;
  items: {
    product_name: string;
    quantity: number;
    price: string;
  }[];
  total_price: string;
  status: string;
  created_at: string;
}

export interface GalleryImage {
  id: number;
  title: string;
  image: string;
}
