import type { Accessory, CartItem } from "./types";
import type { CategorySlug } from "./types";

export function formatCurrency(centavos: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(centavos / 100);
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

export interface FilterOptions {
  query: string;
  categories: Set<CategorySlug>;
  priceRange: [number, number];
}

export function filterAccessories(
  accessories: Accessory[],
  { query, categories, priceRange }: FilterOptions
): Accessory[] {
  const q = normalize(query.trim());
  return accessories.filter((a) => {
    if (categories.size > 0 && !categories.has(a.category)) return false;
    if (a.price < priceRange[0] || a.price > priceRange[1]) return false;
    if (q) {
      const haystack = normalize(
        [a.name, a.shortName, a.description, ...(a.tags ?? []), a.partNumber ?? ""].join(" ")
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function generateWhatsAppUrl(items: CartItem[], phone?: string): string {
  const lines = items.map(
    (item) =>
      `• ${item.quantity}x ${item.accessory.shortName}${item.accessory.partNumber ? ` (${item.accessory.partNumber})` : ""} — ${formatCurrency(item.accessory.price * item.quantity)}`
  );
  const total = items.reduce((sum, i) => sum + i.accessory.price * i.quantity, 0);
  const message = [
    "Olá! Gostaria de solicitar os seguintes acessórios para o Spark EUV:",
    "",
    ...lines,
    "",
    `*Total: ${formatCurrency(total)}*`,
  ].join("\n");

  const base = phone ? `https://wa.me/${phone}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}
