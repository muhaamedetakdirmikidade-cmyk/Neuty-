
import React from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        <button 
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-lg transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-blue-600 hover:text-white"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">{product.category === 'Men' ? 'Masculino' : 'Feminino'}</p>
        <h3 className="text-base font-semibold text-gray-800 line-clamp-1">{product.name}</h3>
        <p className="mt-1 text-lg font-bold text-black">Mzn {product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};
