"use client";

import { useState } from "react";
import type { Accessory } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";

interface Props {
  accessories: Accessory[];
}

function ListItem({
  accessory,
  onOpenDetail,
}: {
  accessory: Accessory;
  onOpenDetail: (a: Accessory) => void;
}) {
  const { addItem, items } = useCart();
  const inCart = items.some((i) => i.accessory.id === accessory.id);

  return (
    <article className="bg-white rounded-xl border border-gray-200 hover:border-[#D1AD57] hover:shadow-sm transition-all duration-200 flex items-center gap-4 p-4">
      <div className="flex-1 min-w-0">
        <button
          onClick={() => onOpenDetail(accessory)}
          className="text-sm font-semibold text-gray-800 hover:text-[#B8922E] transition-colors text-left line-clamp-2 focus:outline-none"
        >
          {accessory.shortName}
        </button>
        {accessory.partNumber && (
          <p className="text-xs font-mono text-gray-400 mt-0.5">Ref: {accessory.partNumber}</p>
        )}
      </div>
      <div className="shrink-0 text-right flex flex-col items-end gap-2">
        <span className="text-base font-black text-[#D1AD57]">
          {formatCurrency(accessory.price)}
        </span>
        <button
          onClick={() => addItem(accessory)}
          className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
            inCart
              ? "bg-gray-900 text-white hover:bg-gray-700"
              : "bg-[#D1AD57] text-white hover:bg-[#B8922E]"
          }`}
        >
          {inCart ? "✓" : "+ Carrinho"}
        </button>
      </div>
    </article>
  );
}

export default function ProductGrid({ accessories }: Props) {
  const [selectedAccessory, setSelectedAccessory] = useState<Accessory | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  if (accessories.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-4xl mb-4">🔍</p>
        <p className="text-gray-500 text-base font-medium">Nenhum acessório encontrado</p>
        <p className="text-gray-400 text-sm mt-1">Tente ajustar os filtros ou a busca</p>
      </div>
    );
  }

  return (
    <>
      {/* View toggle */}
      <div className="flex justify-end mb-4">
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          <button
            onClick={() => setViewMode("grid")}
            className={`px-3 py-1.5 transition-colors ${
              viewMode === "grid"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-500 hover:bg-gray-50"
            }`}
            aria-label="Grade"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`px-3 py-1.5 transition-colors border-l border-gray-200 ${
              viewMode === "list"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-500 hover:bg-gray-50"
            }`}
            aria-label="Lista"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {accessories.map((a) => (
            <ProductCard key={a.id} accessory={a} onOpenDetail={setSelectedAccessory} />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {accessories.map((a) => (
            <ListItem key={a.id} accessory={a} onOpenDetail={setSelectedAccessory} />
          ))}
        </div>
      )}

      <ProductModal
        accessory={selectedAccessory}
        onClose={() => setSelectedAccessory(null)}
      />
    </>
  );
}
