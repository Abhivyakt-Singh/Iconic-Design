import React from 'react';

export const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">About Us</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Story</h2>
          <p className="text-gray-600 mb-6">
            Founded in 2024, Luxe Jewelry has been dedicated to bringing you the finest
            selection of handcrafted jewelry. Our pieces are carefully selected and
            designed to bring elegance and sophistication to any occasion.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Commitment</h2>
          <p className="text-gray-600 mb-6">
            We believe in quality, craftsmanship, and exceptional customer service.
            Each piece in our collection is carefully inspected to ensure it meets
            our high standards of excellence.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Materials</h2>
          <p className="text-gray-600">
            We use only the finest materials, including ethically sourced diamonds,
            precious gems, and high-quality metals. Our commitment to sustainability
            and ethical practices is at the heart of everything we do.
          </p>
        </div>
      </div>
    </div>
  );
};