import React from "react";

const ProductCard = (props) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md relative w-full max-w-xs mx-auto my-4 text-center">
      {/* Discount Badge */}
      <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
        -10%
      </div>

      {/* Favorite Icon */}
      <div className="absolute top-2 right-2 w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center">
        <svg
          className="w-3 h-3 text-gray-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
          2 5.42 4.42 3 7.5 3c1.74 0 3.41 1.01 
          4.5 2.09C13.09 4.01 14.76 3 16.5 3 
          19.58 3 22 5.42 22 8.5c0 3.78-3.4 
          6.86-8.55 11.18L12 21z" />
        </svg>
      </div>

      {/* Product Image */}
      <img
        src={props.img}
        alt={props.name}
        className="w-full h-40 object-cover rounded-md"
      />

      {/* Add to Cart Button */}
      <button className="mt-4 bg-gray-100 text-gray-800 py-2 px-4 rounded-md flex items-center justify-center mx-auto hover:bg-gray-200">
        <svg
          className="w-4 h-4 mr-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M3 3h2l.4 2M7 13h14l-1.35 6.72a1 1 0 01-.98.78H6.33a1 1 0 01-.98-.8L4 5H2" />
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
        </svg>
        Add to cart
      </button>

      {/* Product Info */}
      <p className="mt-4 text-sm text-gray-700">{props.name}</p>
      <p className="font-bold text-lg text-gray-900">{props.amount}</p>
    </div>
  );
};

export default ProductCard;
