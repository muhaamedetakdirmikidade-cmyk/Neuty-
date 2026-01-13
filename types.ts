
export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Men' | 'Women';
  image: string;
  description: string;
  colors: string[];
  sizes: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type View = 'home' | 'men' | 'women' | 'ai-stylist' | 'cart';
