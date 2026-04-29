import type { CategorySlug } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";
import CategoryIcon from "./CategoryIcon";

interface Props {
  category: CategorySlug;
  size?: "sm" | "md" | "lg";
}

const bgColors: Record<CategorySlug, string> = {
  peliculas: "#EFF6FF",
  "protecao-estetica": "#F0FDF4",
  "porta-malas": "#FFF7ED",
  "interior-tecnologia": "#FDF4FF",
  carregamento: "#FFFBEB",
};

const iconColors: Record<CategorySlug, string> = {
  peliculas: "#3B82F6",
  "protecao-estetica": "#22C55E",
  "porta-malas": "#F97316",
  "interior-tecnologia": "#A855F7",
  carregamento: "#D1AD57",
};

export default function ProductPlaceholderImage({ category, size = "md" }: Props) {
  const cat = CATEGORIES.find((c) => c.slug === category)!;
  const bg = bgColors[category];
  const color = iconColors[category];
  const heights: Record<string, string> = { sm: "h-32", md: "h-48", lg: "h-64" };
  const iconSizes: Record<string, string> = { sm: "w-10 h-10", md: "w-16 h-16", lg: "w-20 h-20" };

  return (
    <div
      className={`w-full ${heights[size]} flex flex-col items-center justify-center rounded-t-xl gap-2`}
      style={{ background: bg }}
    >
      <div style={{ color }}>
        <CategoryIcon icon={cat.icon} className={iconSizes[size]} />
      </div>
      <span className="text-xs font-medium" style={{ color }}>
        {cat.name}
      </span>
    </div>
  );
}
