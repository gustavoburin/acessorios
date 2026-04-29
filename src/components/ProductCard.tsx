"use client";

import type { Accessory } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import ProductImage from "./ProductImage";

interface Props {
  accessory: Accessory;
  onOpenDetail: (accessory: Accessory) => void;
}

export default function ProductCard({ accessory, onOpenDetail }: Props) {
  const { addItem, items } = useCart();
  const inCart = items.some((i) => i.accessory.id === accessory.id);

  return (
    <article className="bg-white rounded-xl border border-gray-200 hover:border-[#D1AD57] hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group">
      {/* Image area */}
      <button
        onClick={() => onOpenDetail(accessory)}
        className="focus:outline-none"
        aria-label={`Ver detalhes de ${accessory.shortName}`}
      >
        <ProductImage
          partNumber={accessory.partNumber}
          category={accessory.category}
          shortName={accessory.shortName}
          size="md"
        />
      </button>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Part number badge */}
        {accessory.partNumber && (
          <span className="self-start text-[10px] font-mono bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
            {accessory.partNumber}
          </span>
        )}

        {/* Name */}
        <button
          onClick={() => onOpenDetail(accessory)}
          className="text-left text-sm font-semibold text-gray-800 leading-snug hover:text-[#B8922E] transition-colors line-clamp-3 focus:outline-none"
        >
          {accessory.shortName}
        </button>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-2 mt-auto">
          <span className="text-lg font-black text-[#D1AD57]">
            {formatCurrency(accessory.price)}
          </span>
          <button
            onClick={() => addItem(accessory)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors shrink-0 ${
              inCart
                ? "bg-gray-900 text-white hover:bg-gray-700"
                : "bg-[#D1AD57] text-white hover:bg-[#B8922E]"
            }`}
          >
            {inCart ? "✓ Adicionado" : "+ Carrinho"}
          </button>
        </div>
      </div>
    </article>
  );
}
