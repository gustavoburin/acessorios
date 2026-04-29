"use client";

import type { Accessory } from "@/lib/types";
import ProductDetail from "@/components/ProductDetail";

export default function ProductDetailClient({ accessory }: { accessory: Accessory }) {
  return <ProductDetail accessory={accessory} />;
}
