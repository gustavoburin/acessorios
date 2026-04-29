"use client";

import React, { createContext, useContext, useReducer, useEffect, useMemo } from "react";
import type { CartState, CartAction, Accessory, CartItem } from "@/lib/types";

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.accessory.id === action.accessory.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.accessory.id === action.accessory.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return { items: [...state.items, { accessory: action.accessory, quantity: 1 }] };
    }
    case "REMOVE_ITEM":
      return { items: state.items.filter((i) => i.accessory.id !== action.accessoryId) };
    case "UPDATE_QUANTITY": {
      if (action.quantity <= 0) {
        return { items: state.items.filter((i) => i.accessory.id !== action.accessoryId) };
      }
      return {
        items: state.items.map((i) =>
          i.accessory.id === action.accessoryId ? { ...i, quantity: action.quantity } : i
        ),
      };
    }
    case "CLEAR_CART":
      return { items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  addItem: (accessory: Accessory) => void;
  removeItem: (accessoryId: number) => void;
  updateQuantity: (accessoryId: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [isOpen, setIsOpen] = React.useState(false);
  const [hydrated, setHydrated] = React.useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("spark-cart");
      if (saved) {
        const parsed: CartItem[] = JSON.parse(saved);
        parsed.forEach((item) => {
          dispatch({ type: "ADD_ITEM", accessory: item.accessory });
          if (item.quantity > 1) {
            dispatch({
              type: "UPDATE_QUANTITY",
              accessoryId: item.accessory.id,
              quantity: item.quantity,
            });
          }
        });
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("spark-cart", JSON.stringify(state.items));
  }, [state.items, hydrated]);

  const totalItems = useMemo(
    () => state.items.reduce((sum, i) => sum + i.quantity, 0),
    [state.items]
  );
  const totalPrice = useMemo(
    () => state.items.reduce((sum, i) => sum + i.accessory.price * i.quantity, 0),
    [state.items]
  );

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addItem: (accessory) => dispatch({ type: "ADD_ITEM", accessory }),
        removeItem: (id) => dispatch({ type: "REMOVE_ITEM", accessoryId: id }),
        updateQuantity: (id, qty) =>
          dispatch({ type: "UPDATE_QUANTITY", accessoryId: id, quantity: qty }),
        clearCart: () => dispatch({ type: "CLEAR_CART" }),
        totalItems,
        totalPrice,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
