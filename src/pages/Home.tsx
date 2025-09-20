import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div>
      <div className="relative h-[600px] bg-gray-900">
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2070"
          alt="Jewelry Banner"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">Luxe Jewelry</h1>
            <p className="text-xl mb-8">Discover our exclusive collection</p>
            <Link
              to="/shop"
              className="bg-white text-gray-900 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Featured Categories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link to="/shop" className="group">
            <div className="relative h-80 bg-gray-900 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800"
                alt="Rings"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-70 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white">Rings</h3>
              </div>
            </div>
          </Link>
          <Link to="/shop" className="group">
            <div className="relative h-80 bg-gray-900 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
                alt="Necklaces"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-70 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white">Necklaces</h3>
              </div>
            </div>
          </Link>
          <Link to="/shop" className="group">
            <div className="relative h-80 bg-gray-900 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1603974372039-adc49044b6bd?auto=format&fit=crop&q=80&w=800"
                alt="Earrings"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-70 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white">Earrings</h3>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};