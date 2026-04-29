"use client";

import { useState } from "react";
import Image from "next/image";
import type { CategorySlug } from "@/lib/types";
import { getProductImage } from "@/lib/chevrolet-images-map";
import ProductPlaceholderImage from "./ProductPlaceholderImage";

interface Props {
  partNumber: string | null;
  category: CategorySlug;
  shortName: string;
  size?: "sm" | "md" | "lg";
}

const heightMap = { sm: 128, md: 192, lg: 256 };
const heightClass = { sm: "h-32", md: "h-48", lg: "h-64" };

export default function ProductImage({ partNumber, category, shortName, size = "md" }: Props) {
  const cdnUrl = partNumber ? getProductImage(partNumber) : undefined;
  const [failed, setFailed] = useState(false);

  if (!cdnUrl || failed) {
    return <ProductPlaceholderImage category={category} size={size} />;
  }

  return (
    <div className={`relative w-full ${heightClass[size]} rounded-t-xl overflow-hidden bg-gray-50`}>
      <Image
        src={cdnUrl}
        alt={shortName}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover"
        onError={() => setFailed(true)}
        unoptimized
      />
    </div>
  );
}
