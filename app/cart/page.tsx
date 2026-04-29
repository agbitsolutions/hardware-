"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Cart() {
  const [cart, setCart] = useState<any[]>([]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900">Your Cart</h1>
          <span className="text-gray-500 font-medium">{cart.length} Items</span>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🛒</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
            <Link 
              href="/products" 
              className="inline-block bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-100 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-gray-900">₹{item.price}</p>
                  <button className="text-red-500 text-sm font-bold hover:underline">Remove</button>
                </div>
              </div>
            ))}

            <div className="mt-10 bg-white p-8 rounded-3xl border border-gray-100 shadow-lg">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-500 font-medium">Subtotal</span>
                <span className="text-2xl font-bold text-gray-900">
                  ₹{cart.reduce((acc, item) => acc + item.price, 0)}
                </span>
              </div>
              <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-extrabold text-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                Checkout Now
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
