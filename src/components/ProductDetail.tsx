"use client";

import type { Accessory } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { CATEGORIES } from "@/lib/constants";
import ProductImage from "./ProductImage";

interface Props {
  accessory: Accessory;
  onClose?: () => void;
}

export default function ProductDetail({ accessory, onClose }: Props) {
  const { addItem, items } = useCart();
  const inCart = items.some((i) => i.accessory.id === accessory.id);
  const category = CATEGORIES.find((c) => c.slug === accessory.category);

  return (
    <div className="bg-white rounded-2xl overflow-hidden max-w-xl w-full">
      <ProductImage
        partNumber={accessory.partNumber}
        category={accessory.category}
        shortName={accessory.shortName}
        size="lg"
      />

      <div className="p-6 space-y-4">
        {/* Category + part number */}
        <div className="flex items-center gap-2 flex-wrap">
          {category && (
            <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
              {category.name}
            </span>
          )}
          {accessory.partNumber && (
            <span className="text-xs font-mono bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full">
              Ref: {accessory.partNumber}
            </span>
          )}
          {accessory.isOriginal && (
            <span className="text-xs font-semibold bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-full">
              ✓ Original GM
            </span>
          )}
        </div>

        {/* Name */}
        <h2 className="text-lg font-bold text-gray-900 leading-snug">{accessory.name}</h2>

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed">{accessory.description}</p>

        {/* Price + CTA */}
        <div className="flex items-center gap-4 pt-2">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Preço</p>
            <p className="text-2xl font-black text-[#D1AD57]">
              {formatCurrency(accessory.price)}
            </p>
          </div>
          <button
            onClick={() => {
              addItem(accessory);
              onClose?.();
            }}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors ${
              inCart
                ? "bg-gray-900 text-white hover:bg-gray-700"
                : "bg-[#D1AD57] text-white hover:bg-[#B8922E]"
            }`}
          >
            {inCart ? "✓ No carrinho" : "Adicionar ao Carrinho"}
          </button>
        </div>
      </div>
    </div>
  );
}
