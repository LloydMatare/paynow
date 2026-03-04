"use client";

import React, { useState } from "react";
import {
  ShoppingCart,
  CreditCard,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { motion } from "motion/react";

const ITEMS = [
  {
    id: 1,
    name: "Premium Subscription",
    price: 10.0,
    description: "One month of premium access",
  },
  {
    id: 2,
    name: "Digital Art Pack",
    price: 5.5,
    description: "Collection of high-res wallpapers",
  },
  {
    id: 3,
    name: "Developer Guide",
    price: 15.0,
    description: "Comprehensive guide to Paynow integration",
  },
];

export default function PaynowDemo() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cart, setCart] = useState<typeof ITEMS>([]);

  const addToCart = (item: (typeof ITEMS)[0]) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/paynow/initiate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reference: `INV-${Date.now()}`,
          email: "digitalpayments@compulink.co.zw", // In a real app, get this from user input or session
          items: cart.map((item) => ({ name: item.name, price: item.price })),
        }),
      });

      const data = await response.json();

      if (data.success && data.redirectUrl) {
        // Redirect the user to Paynow
        window.location.href = data.redirectUrl;
      } else {
        setError(
          data.error ||
            "Failed to initiate payment. Please ensure your Integration ID and Key are configured.",
        );
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight mb-2"
          >
            Paynow Integration Demo
          </motion.h1>
          <p className="text-zinc-500">
            Experience a seamless checkout flow with Paynow for Zimbabwe.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Products List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Available Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ITEMS.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-zinc-500 text-sm mb-4">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-mono font-semibold">
                      ${item.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-zinc-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-zinc-800 transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-md sticky top-8">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Your Cart
              </h2>

              {cart.length === 0 ? (
                <div className="text-center py-8 text-zinc-400">
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4 mb-6">
                  {cart.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center text-sm"
                    >
                      <span className="text-zinc-600">{item.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-mono">
                          ${item.price.toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeFromCart(index)}
                          className="text-red-500 hover:text-red-700 text-xs"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-zinc-100 flex justify-between items-center font-bold text-lg">
                    <span>Total</span>
                    <span className="font-mono">${total.toFixed(2)}</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                disabled={cart.length === 0 || loading}
                onClick={handleCheckout}
                className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-200"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Checkout with Paynow
                  </>
                )}
              </button>

              <p className="mt-4 text-[10px] text-center text-zinc-400 uppercase tracking-widest">
                Secure Payment via Paynow Zimbabwe
              </p>
            </div>
          </div>
        </div>

        {/* Integration Steps */}
        <section className="mt-20 border-t border-zinc-200 pt-12">
          <h2 className="text-2xl font-bold mb-8 text-center">
            How to use this integration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-10 h-10 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="font-bold">Configure Keys</h3>
              <p className="text-sm text-zinc-500">
                Get your Integration ID and Key from the Paynow Merchant Portal
                and add them to your environment variables.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-10 h-10 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="font-bold">Initiate Payment</h3>
              <p className="text-sm text-zinc-500">
                Use the <code>paynow.send(payment)</code> method on the server
                to get a redirect URL for your customer.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-10 h-10 bg-zinc-900 text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="font-bold">Handle Return</h3>
              <p className="text-sm text-zinc-500">
                After payment, Paynow redirects the user back to your site. You
                can then poll the status to confirm the transaction.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
