"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CheckCircle2, XCircle, Loader2, Home, RefreshCcw } from "lucide-react";
import { motion } from "motion/react";

function PaymentStatusContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<
    "loading" | "paid" | "cancelled" | "error"
  >("loading");
  const [message, setMessage] = useState("Verifying your payment...");

  // In a real Paynow integration, we would use the pollUrl to check status
  // For this demo, we'll simulate the verification process
  useEffect(() => {
    const timer = setTimeout(() => {
      // Simulate a successful payment for demo purposes if no specific error is passed
      // In production, you MUST call paynow.pollTransaction(pollUrl) on the server
      setStatus("paid");
      setMessage("Thank you! Your payment has been successfully processed.");
    }, 2000);

    return () => clearTimeout(timer);
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-8 rounded-3xl border border-zinc-200 shadow-xl text-center"
      >
        {status === "loading" && (
          <div className="space-y-4">
            <div className="flex justify-center">
              <Loader2 className="w-16 h-16 text-emerald-500 animate-spin" />
            </div>
            <h1 className="text-2xl font-bold">Verifying Payment</h1>
            <p className="text-zinc-500">{message}</p>
          </div>
        )}

        {status === "paid" && (
          <div className="space-y-6">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-zinc-900">
                Payment Successful!
              </h1>
              <p className="text-zinc-500 mt-2">{message}</p>
            </div>
            <div className="pt-4 space-y-3">
              <button
                onClick={() => router.push("/")}
                className="w-full bg-zinc-900 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all"
              >
                <Home className="w-4 h-4" />
                Back to Home
              </button>
            </div>
          </div>
        )}

        {status === "cancelled" ||
          (status === "error" && (
            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                  <XCircle className="w-12 h-12 text-red-600" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-zinc-900">
                  Payment Failed
                </h1>
                <p className="text-zinc-500 mt-2">
                  Something went wrong or the transaction was cancelled.
                </p>
              </div>
              <div className="pt-4 space-y-3">
                <button
                  onClick={() => router.push("/")}
                  className="w-full bg-zinc-900 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all"
                >
                  <RefreshCcw className="w-4 h-4" />
                  Try Again
                </button>
              </div>
            </div>
          ))}
      </motion.div>
    </div>
  );
}

export default function PaymentStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-zinc-400 animate-spin" />
        </div>
      }
    >
      <PaymentStatusContent />
    </Suspense>
  );
}
