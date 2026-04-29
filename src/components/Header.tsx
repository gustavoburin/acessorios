"use client";

import { useCart } from "@/contexts/CartContext";

export default function Header() {
  const { totalItems, setIsOpen, isOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Title */}
          <div className="flex items-center">
            <div>
              <span className="text-base font-bold text-gray-900 tracking-tight">Spark EUV</span>
              <span className="ml-2 text-xs font-medium text-[#D1AD57] uppercase tracking-widest">
                Acessórios
              </span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-xs text-gray-400">
              Preços da concessionária
            </span>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative flex items-center gap-2 bg-[#D1AD57] hover:bg-[#B8922E] text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors"
              aria-label="Abrir carrinho"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
              <span>Carrinho</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
