
import React from 'react';
import { FaChevronDown } from 'react-icons/fa';

const categories = [
  { name: 'All Categories', value: 'all' },
  { name: 'Electronics', value: 'electronics' },
  { name: 'Fashion', value: 'fashion' },
  { name: 'Home', value: 'home' },
  { name: 'Beauty', value: 'beauty' },
  { name: 'Sports', value: 'sports' },
];

const HeaderBottom = ({ onCategoryChange }) => {
  return (
    <div className="w-full bg-gradient-to-r from-blue-50 to-blue-100 shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between py-2">
        <div className="flex items-center space-x-4">
          <label className="text-blue-700 font-semibold mr-2 text-lg drop-shadow" htmlFor="category-select">
            Categories:
          </label>
          <div className="relative">
            <div className="bg-white/70 backdrop-blur-md rounded-md border-2 border-gradient-to-r from-blue-400 via-purple-300 to-pink-300 shadow-xl transition-all duration-300 hover:scale-105">
              <select
                id="category-select"
                className="appearance-none px-5 py-2 pr-10 rounded-md bg-transparent text-gray-800 font-bold text-base focus:outline-none transition-all duration-300 cursor-pointer"
                onChange={e => onCategoryChange && onCategoryChange(e.target.value)}
                style={{ WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' }}
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value} className="bg-white text-gray-800 font-semibold">
                    {cat.name}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute top-1/2 right-6 transform -translate-y-1/2 text-blue-400 text-xl">
                <FaChevronDown />
              </span>
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <span className="text-sm text-gray-500">Free shipping on orders over $50</span>
          <span className="text-sm text-blue-600 font-semibold">New Arrivals</span>
        </div>
      </div>
    </div>
  );
};

export default HeaderBottom;
