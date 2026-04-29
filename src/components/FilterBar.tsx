"use client";

import { useState, useMemo } from "react";
import type { Accessory, CategorySlug } from "@/lib/types";
import { CATEGORIES, CATEGORY_ORDER } from "@/lib/constants";
import { filterAccessories } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";
import accessories from "@/data/accessories";
import CategoryIcon from "./CategoryIcon";
import ProductGrid from "./ProductGrid";

const MAX_PRICE = 130000000; // R$ 13.000 in centavos (above most expensive)

export default function FilterBar() {
  const [query, setQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<Set<CategorySlug>>(new Set());
  const [priceRange, setPriceRange] = useState<[number, number]>([0, MAX_PRICE]);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const results = filterAccessories(accessories, { query, categories: selectedCategories, priceRange });
    return [...results].sort(
      (a, b) => (CATEGORY_ORDER[a.category] ?? 99) - (CATEGORY_ORDER[b.category] ?? 99)
    );
  }, [query, selectedCategories, priceRange]);

  const toggleCategory = (slug: CategorySlug) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const clearFilters = () => {
    setQuery("");
    setSelectedCategories(new Set());
    setPriceRange([0, MAX_PRICE]);
  };

  const hasFilters =
    query.trim() !== "" ||
    selectedCategories.size > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < MAX_PRICE;

  return (
    <div>
      {/* Search row */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar acessório..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#D1AD57] focus:ring-1 focus:ring-[#D1AD57] transition"
          />
        </div>
        <button
          onClick={() => setShowFilters((v) => !v)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            showFilters || hasFilters
              ? "border-[#D1AD57] bg-amber-50 text-[#B8922E]"
              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
          </svg>
          Filtros
          {hasFilters && (
            <span className="bg-[#D1AD57] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              !
            </span>
          )}
        </button>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-gray-400 hover:text-gray-700 transition-colors whitespace-nowrap"
          >
            Limpar
          </button>
        )}
      </div>

      {/* Expandable filters */}
      {showFilters && (
        <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5 mb-6 space-y-5">
          {/* Categories */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Categorias
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategories.has(cat.slug);
                return (
                  <button
                    key={cat.slug}
                    onClick={() => toggleCategory(cat.slug)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                      active
                        ? "bg-[#D1AD57] text-white border-[#D1AD57]"
                        : "bg-white text-gray-600 border-gray-200 hover:border-[#D1AD57] hover:text-[#B8922E]"
                    }`}
                  >
                    <CategoryIcon icon={cat.icon} className="w-3.5 h-3.5" />
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price range */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Faixa de preço
              </p>
              <span className="text-xs text-gray-500">
                {formatCurrency(priceRange[0])} – {formatCurrency(priceRange[1])}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={MAX_PRICE}
              step={10000}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full"
              aria-label="Preço máximo"
            />
          </div>
        </div>
      )}

      {/* Category pills always visible (quick access) */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map((cat) => {
          const active = selectedCategories.has(cat.slug);
          return (
            <button
              key={cat.slug}
              onClick={() => toggleCategory(cat.slug)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                active
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              }`}
            >
              <CategoryIcon icon={cat.icon} className="w-3 h-3" />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          <span className="font-semibold text-gray-800">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "acessório" : "acessórios"}
          {hasFilters && " encontrados"}
        </p>
      </div>

      <ProductGrid accessories={filtered} />
    </div>
  );
}
