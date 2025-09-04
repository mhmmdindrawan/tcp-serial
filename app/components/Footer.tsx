"use client";

import React from "react";

const Footer: React.FC<{ connected: boolean }> = ({ connected }) => {
  return (
    <footer className="flex items-center justify-between w-full px-6 py-2 rounded-lg mt-6 mb-6">
      {/* Copyright */}
      <span className="text-xs text-gray-500 bg-gray-200 px-3 py-1 rounded-full shadow-md">
        Copyright BCT 2024
      </span>

      {/* Center Buttons */}
      <div className="flex gap-3">
        <button
          aria-label="Gate Controller"
          className={`text-white text-xs px-4 py-1 rounded-full shadow-md transition ${connected ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}
        >
          Gate Controller
        </button>
        <button
          aria-label="Payment"
          className="bg-pink-500 text-white text-xs px-4 py-1 rounded-full shadow-md hover:bg-pink-600 transition"
        >
          Payment
        </button>
      </div>

      {/* BSS Parking */}
      <span className="text-xs text-gray-500 bg-gray-200 px-3 py-1 rounded-full shadow-md">
        BSS Parking
      </span>
    </footer>
  );
};

export default Footer;
