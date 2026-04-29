export type CategorySlug =
  | "peliculas"
  | "protecao-estetica"
  | "porta-malas"
  | "interior-tecnologia"
  | "carregamento";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: "film" | "shield" | "box" | "chip" | "bolt";
}

export interface Accessory {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  price: number; // in centavos
  category: CategorySlug;
  partNumber: string | null;
  isOriginal: boolean;
  tags: string[];
}

export interface CartItem {
  accessory: Accessory;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: "ADD_ITEM"; accessory: Accessory }
  | { type: "REMOVE_ITEM"; accessoryId: number }
  | { type: "UPDATE_QUANTITY"; accessoryId: number; quantity: number }
  | { type: "CLEAR_CART" };
