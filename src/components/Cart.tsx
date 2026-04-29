"use client";

import { useEffect, useRef } from "react";
import { useCart } from "@/contexts/CartContext";
import { formatCurrency, generateWhatsAppUrl } from "@/lib/utils";
import type { CartItem } from "@/lib/types";
import { DEALER_WHATSAPP } from "@/lib/constants";

function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 leading-snug line-clamp-2">
          {item.accessory.shortName}
        </p>
        {item.accessory.partNumber && (
          <p className="text-xs font-mono text-gray-400 mt-0.5">{item.accessory.partNumber}</p>
        )}
        <p className="text-sm font-bold text-[#D1AD57] mt-1">
          {formatCurrency(item.accessory.price * item.quantity)}
        </p>
      </div>
      <div className="flex flex-col items-end gap-2 shrink-0">
        {/* Quantity controls */}
        <div className="flex items-center gap-1 bg-gray-100 rounded-full">
          <button
            onClick={() => updateQuantity(item.accessory.id, item.quantity - 1)}
            className="w-6 h-6 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200 text-sm font-bold transition-colors"
            aria-label="Diminuir"
          >
            −
          </button>
          <span className="text-xs font-bold text-gray-700 w-5 text-center">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.accessory.id, item.quantity + 1)}
            className="w-6 h-6 rounded-full flex items-center justify-center text-gray-600 hover:bg-gray-200 text-sm font-bold transition-colors"
            aria-label="Aumentar"
          >
            +
          </button>
        </div>
        <button
          onClick={() => removeItem(item.accessory.id)}
          className="text-[10px] text-gray-400 hover:text-red-500 transition-colors"
          aria-label="Remover item"
        >
          remover
        </button>
      </div>
    </div>
  );
}

export default function Cart() {
  const { items, totalItems, totalPrice, clearCart, isOpen, setIsOpen } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen, setIsOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [setIsOpen]);

  const handleWhatsApp = () => {
    const url = generateWhatsAppUrl(items, DEALER_WHATSAPP || undefined);
    window.open(url, "_blank");
  };

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" aria-hidden />

      {/* Panel */}
      <div
        ref={panelRef}
        className="fixed top-0 right-0 h-full w-full max-w-sm z-50 bg-white shadow-2xl flex flex-col"
        role="dialog"
        aria-label="Carrinho de compras"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div>
            <h2 className="text-base font-bold text-gray-900">Carrinho</h2>
            <p className="text-xs text-gray-400">
              {totalItems === 0
                ? "Vazio"
                : `${totalItems} ${totalItems === 1 ? "item" : "itens"}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-gray-400 hover:text-red-500 transition-colors"
              >
                Limpar
              </button>
            )}
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
              aria-label="Fechar carrinho"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <svg
                className="w-12 h-12 text-gray-200 mb-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
              <p className="text-gray-500 text-sm font-medium">Carrinho vazio</p>
              <p className="text-gray-400 text-xs mt-1">
                Adicione acessórios para solicitar
              </p>
            </div>
          ) : (
            <div className="py-2">
              {items.map((item) => (
                <CartItemRow key={item.accessory.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Total estimado</span>
              <span className="text-xl font-black text-[#D1AD57]">
                {formatCurrency(totalPrice)}
              </span>
            </div>
            <p className="text-[11px] text-gray-400 leading-snug">
              Preços sujeitos a alteração. Valores não incluem mão de obra de instalação.
            </p>
            <button
              onClick={handleWhatsApp}
              className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
              Enviar pelo WhatsApp
            </button>
          </div>
        )}
      </div>
    </>
  );
}
