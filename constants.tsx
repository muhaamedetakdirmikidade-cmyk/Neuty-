
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Blazer Estruturado Navy',
    price: 459.90,
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1594932224828-b4b05a832974?auto=format&fit=crop&q=80&w=800',
    description: 'Um blazer clássico com corte moderno para ocasiões formais e semi-formais.',
    colors: ['Azul Marinho', 'Preto'],
    sizes: ['P', 'M', 'G', 'GG']
  },
  {
    id: '2',
    name: 'Vestido Midi Floral',
    price: 289.00,
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800',
    description: 'Vestido elegante com estampa floral delicada, perfeito para eventos diurnos.',
    colors: ['Rosa', 'Branco'],
    sizes: ['PP', 'P', 'M', 'G']
  },
  {
    id: '3',
    name: 'Calça Chino Slim',
    price: 189.90,
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1473966968600-fa804b86d30b?auto=format&fit=crop&q=80&w=800',
    description: 'Conforto e estilo com nossa calça chino feita de algodão premium.',
    colors: ['Bege', 'Cinza'],
    sizes: ['38', '40', '42', '44']
  },
  {
    id: '4',
    name: 'Jaqueta de Couro Eco',
    price: 399.00,
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&q=80&w=800',
    description: 'Um toque rebelde e sofisticado para qualquer look feminino.',
    colors: ['Preto'],
    sizes: ['P', 'M', 'G']
  },
  {
    id: '5',
    name: 'Camisa Linho Casual',
    price: 159.00,
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
    description: 'Leveza e frescor para os dias quentes com o linho de alta qualidade.',
    colors: ['Branco', 'Azul'],
    sizes: ['P', 'M', 'G', 'GG']
  },
  {
    id: '6',
    name: 'Saia Plissada Elegance',
    price: 219.00,
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800',
    description: 'Movimento e elegância em uma peça versátil para o dia a dia.',
    colors: ['Verde', 'Preto'],
    sizes: ['P', 'M', 'G']
  }
];
