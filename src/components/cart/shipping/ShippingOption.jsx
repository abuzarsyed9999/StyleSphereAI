import React from "react";

/**
 * ShippingOption – Single shipping method radio item.
 * @param {Object} props
 * @param {string} props.id
 * @param {string} props.name
 * @param {string} props.description
 * @param {number} props.price
 * @param {string} props.duration
 * @param {boolean} props.selected
 * @param {function} props.onSelect
 */
const ShippingOption = ({
  id,
  name,
  description,
  price,
  duration,
  selected,
  onSelect,
}) => {
  const formatPrice = (price) => {
    if (price === 0) return "Free";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <label
      className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all ${
        selected
          ? "border-green-500 bg-green-50 dark:bg-green-900/20"
          : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
      }`}
    >
      <input
        type="radio"
        name="shipping"
        value={id}
        checked={selected}
        onChange={() => onSelect({ id, name, price, duration })}
        className="mt-1 mr-3 text-green-600 focus:ring-green-500"
      />
      <div className="flex-1">
        <div className="flex justify-between">
          <span className="font-medium text-gray-900 dark:text-white">
            {name}
          </span>
          <span className="font-medium text-gray-900 dark:text-white">
            {formatPrice(price)}
          </span>
        </div>
        {description && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        )}
        {duration && (
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Delivery in {duration}
          </p>
        )}
      </div>
    </label>
  );
};

export default ShippingOption;
