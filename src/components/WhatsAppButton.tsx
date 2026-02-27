"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const PHONE_NUMBER = "255716574730";
const DEFAULT_MESSAGE = "Hello A2Z Green Energy! I'd like to inquire about your biomass fuel products.";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
      <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.129 6.746 3.047 9.383L1.054 31.1l5.914-1.953A15.9 15.9 0 0 0 16.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0Zm9.32 22.598c-.39 1.1-1.932 2.013-3.168 2.28-.844.179-1.946.322-5.66-1.217-4.754-1.966-7.812-6.798-8.047-7.112-.227-.314-1.904-2.537-1.904-4.84s1.205-3.434 1.633-3.904c.39-.428.928-.625 1.244-.625.15 0 .286.007.408.013.428.019.642.045.924.717.354.838 1.215 2.96 1.32 3.177.107.217.213.505.068.805-.137.306-.256.443-.473.69-.217.248-.422.437-.639.703-.2.234-.422.484-.176.912.246.422 1.096 1.807 2.354 2.928 1.617 1.44 2.98 1.888 3.404 2.098.428.21.683.176.934-.107.256-.29 1.1-1.278 1.393-1.717.286-.44.579-.362.976-.217.4.143 2.52 1.188 2.951 1.404.428.217.714.322.82.505.104.183.104 1.062-.286 2.162v-.002Z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  const handleChat = () => {
    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-white rounded-2xl shadow-2xl shadow-black/15 border border-gray-100 w-[320px] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#075E54] p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <WhatsAppIcon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold text-sm">A2Z Green Energy</p>
                <p className="text-white/70 text-xs">Usually replies instantly</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white transition-colors p-1"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 bg-[#ECE5DD] min-h-[120px]">
              <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-sm max-w-[85%]">
                <p className="text-sm text-gray-800 leading-relaxed">
                  Hello! 👋 Welcome to A2Z Green Energy. How can we help you
                  today?
                </p>
                <p className="text-[10px] text-gray-400 mt-1 text-right">
                  Now
                </p>
              </div>
            </div>

            {/* Action */}
            <div className="p-3 bg-white border-t border-gray-100">
              <button
                onClick={handleChat}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white font-semibold py-3 px-4 rounded-xl transition-colors text-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Start Conversation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 bg-[#25D366] hover:bg-[#1fb855] text-white rounded-full shadow-lg shadow-[#25D366]/30 flex items-center justify-center transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="whatsapp"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <WhatsAppIcon className="w-7 h-7" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        )}
      </motion.button>
    </div>
  );
}
