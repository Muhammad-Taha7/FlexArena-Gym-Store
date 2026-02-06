import React from "react";
import { X, ShoppingCart } from "lucide-react";

const CartDrawer = ({ open, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-40 transition-all duration-300 ${
          open 
            ? "opacity-100 pointer-events-auto" 
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Cart Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 transform transition-all duration-300 shadow-2xl ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-[#097969] to-[#0a8c78]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-md">
              <ShoppingCart className="h-5 w-5 text-[#097969]" />
            </div>
            <div>
              <h2 className="font-bold text-xl text-white">Your Cart</h2>
              <p className="text-white/90 text-sm font-medium">0 items</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Close cart"
          >
            <X className="h-6 w-6 text-white" />
          </button>
        </div>

        {/* Empty Cart Content */}
        <div className="flex flex-col items-center justify-center h-full p-6 text-center">
          <div className="h-24 w-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <ShoppingCart className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-700 mb-2">Your cart is empty</h3>
          <p className="text-gray-500 mb-6">Add some items to get started!</p>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-[#097969] text-white rounded-lg font-semibold hover:bg-[#086357] transition-colors shadow-md"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;