import React from 'react';
import { Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Favorites = () => {
  const { favorites, removeFromFavorites, addToCart } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Favorites</h1>
      
      {favorites.length === 0 ? (
        <p className="text-gray-500">You haven't added any favorites yet</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-gray-600 mt-1">{item.description}</p>
                <p className="text-xl font-bold text-gray-900 mt-2">
                  ${item.price.toLocaleString()}
                </p>
                
                <div className="mt-4 flex space-x-2">
                  <button
                    onClick={() => addToCart(item)}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeFromFavorites(item.id)}
                    className="p-2 text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};