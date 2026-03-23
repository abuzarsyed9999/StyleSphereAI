// src/components/cart/EmptyCartState.jsx
import React from "react";
import Link from "next/link";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";

const EmptyCartState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-6 mb-4">
        <ShoppingBagIcon className="w-12 h-12 text-gray-400 dark:text-gray-500" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        Your cart is empty
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md">
        Looks like you haven't added anything to your cart yet. Explore our
        collection and find something you love!
      </p>
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
      >
        Continue Shopping
      </Link>

      {/* Optional: Suggestions */}
      <div className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700 w-full max-w-md">
        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
          You might like:
        </h4>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href="/category/men"
            className="text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full transition-colors"
          >
            Men's Fashion
          </Link>
          <Link
            href="/category/women"
            className="text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full transition-colors"
          >
            Women's Fashion
          </Link>
          <Link
            href="/ai-stylist"
            className="text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full transition-colors"
          >
            AI Stylist
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EmptyCartState;
