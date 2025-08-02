import React, { useState } from "react";
import imgOne from "../asset/front.png";
import imgTwo from "../asset/left.png";

const Body = () => {
  const [count, setCount] = useState(1);

  const countPlus = () => {
    setCount(prev => prev + 1);
  };

  const countMinus = () => {
    if (count > 1) setCount(prev => prev - 1);
  };

  return (
    <div className="flex flex-col md:flex-row md:space-x-10 p-4">
      {/* Right Section: Images */}
      <div className="flex flex-col md:flex-row md:p-10 gap-5">
        <div className="flex md:flex-col gap-3">
          <img src={imgOne} alt="" className="w-[100px] h-[100px] border-2 border-[#dad6d6] object-cover" />
          <img src={imgOne} alt="" className="w-[100px] h-[100px] border-2 border-[#dad6d6] object-cover" />
          <img src={imgTwo} alt="" className="w-[100px] h-[100px] border-2 border-red-800 object-cover" />
        </div>
        <div>
          <img src={imgTwo} alt="" className="w-full max-w-md h-[300px] border-2 border-[#dad6d6] bg-[#dad6d6] object-cover" />
        </div>
      </div>

      {/* Left Section: Details */}
      <div className="w-full max-w-xl mx-auto mt-6 md:mt-0 bg-white shadow-md rounded-lg border border-gray-200 p-4">
        <h2 className="text-gray-700 text-sm font-semibold">
          Brand: <span className="text-black">LG</span>
        </h2>
        <h2 className="text-gray-700 text-sm font-semibold">
          Model: <span className="text-black">OLED42C2PSA</span>
        </h2>
        <p className="text-red-500 text-sm mt-1">Availability: Only 2 in Stock</p>

        <h1 className="text-xl font-bold text-black mt-3">
          LG C2 42 (106CM) 4K SMART OLED EVO TV | WEBOS | CINEMA HDR
        </h1>

        <div className="flex items-center mt-2 space-x-1">
          <span className="text-orange-500 text-lg">★ ★ ★ ★</span>
          <span className="text-gray-400 text-lg">★</span>
        </div>

        <ul className="text-sm text-gray-600 mt-3 space-y-1 list-disc list-inside">
          <li>α9 Gen5 AI Processor with AI Picture Pro & AI 4K Upscaling</li>
          <li>Pixel Dimming, Perfect Black, 100% Color Fidelity & Color Volume</li>
          <li>Hands-free Voice Control, Always Ready</li>
          <li>Dolby Vision IQ with Precision Detail, Dolby Atmos, Filmmaker Mode</li>
          <li>Eye Comfort Display: Low-Blue Light, Flicker-Free</li>
        </ul>

        <div className="mt-4">
          <p className="text-sm font-semibold mb-1 text-gray-700">Available Sizes:</p>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 border border-red-500 text-red-500 rounded text-sm">106 cm (42)</span>
            <span className="px-3 py-1 border border-gray-300 text-gray-600 rounded text-sm">121 cm (48)</span>
            <span className="px-3 py-1 border border-gray-300 text-gray-600 rounded text-sm">139 cm (55)</span>
            <span className="px-3 py-1 border border-gray-300 text-gray-600 rounded text-sm">164 cm (65)</span>
            <span className="px-3 py-1 border border-gray-300 text-gray-600 rounded text-sm">196 cm (77)</span>
            <span className="px-3 py-1 border border-gray-300 text-gray-600 rounded text-sm">210 cm (83)</span>
          </div>
        </div>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-red-600">${(600.72 * count).toFixed(2)}</span>
          <span className="text-sm line-through text-gray-400">$800.00</span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="flex items-center border rounded px-2">
            <button onClick={countMinus} className="text-lg px-2 text-gray-600">−</button>
            <span className="px-2 text-gray-800">{count}</span>
            <button onClick={countPlus} className="text-lg px-2 text-gray-600">+</button>
          </div>
          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm font-semibold">Buy Now</button>
          <button className="border border-red-500 text-red-500 px-4 py-2 rounded text-sm font-semibold">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default Body;
