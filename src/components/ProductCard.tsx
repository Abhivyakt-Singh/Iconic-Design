import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../store/useStore';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, addToFavorites, cart, favorites } = useStore();
  
  const isInCart = cart.some((item) => item.id === product.id);
  const isInFavorites = favorites.some((item) => item.id === product.id);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-gray-600 mt-1">{product.description}</p>
        <p className="text-xl font-bold text-gray-900 mt-2">
          ${product.price.toLocaleString()}
        </p>
        
        <div className="mt-4 flex space-x-2">
          <button
            onClick={() => addToCart(product)}
            disabled={isInCart}
            className={`flex-1 flex items-center justify-center px-4 py-2 rounded-md ${
              isInCart
                ? 'bg-gray-200 text-gray-500'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {isInCart ? 'In Cart' : 'Add to Cart'}
          </button>
          
          <button
            onClick={() => addToFavorites(product)}
            disabled={isInFavorites}
            className={`flex-1 flex items-center justify-center px-4 py-2 rounded-md ${
              isInFavorites
                ? 'bg-gray-200 text-gray-500'
                : 'bg-pink-600 text-white hover:bg-pink-700'
            }`}
          >
            <Heart className="w-4 h-4 mr-2" />
            {isInFavorites ? 'Favorited' : 'Add to Favorites'}
          </button>
        </div>
      </div>
    </div>
  );
};