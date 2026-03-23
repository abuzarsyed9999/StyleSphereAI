// src/pages/search/components/SearchResultsGrid.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../../context/ThemeContext';
import { formatPrice } from '../data/searchData';

const SearchResultsGrid = ({ products, isLoading }) => {
  const { isDark } = useTheme();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className={`rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-200'} h-64 mb-2`} />
            <div className={`h-4 ${isDark ? 'bg-gray-800' : 'bg-gray-200'} rounded w-3/4 mb-2`} />
            <div className={`h-4 ${isDark ? 'bg-gray-800' : 'bg-gray-200'} rounded w-1/2`} />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Link
          key={product.id}
          to={`/product/${product.id}`}
          className={`group rounded-lg overflow-hidden transition-shadow hover:shadow-lg ${isDark ? 'bg-gray-800' : 'bg-white'}`}
        >
          <div className="relative aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {product.discount > 0 && (
              <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                -{product.discount}%
              </span>
            )}
          </div>
          <div className="p-4">
            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{product.brand}</p>
            <h3 className={`text-sm font-medium line-clamp-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {product.name}
            </h3>
            <div className="flex items-center gap-2 mt-2">
              <span className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className={`text-xs line-through ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-yellow-500">★</span>
              <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {product.rating} ({product.reviewCount})
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SearchResultsGrid;