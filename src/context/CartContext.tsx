import React, { createContext, useContext, useState } from "react";

export interface CoffeeItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  rating: string;
  reviews: string;
  category: string;
  description: string;
}

export interface CartItem extends CoffeeItem {
  size: "S" | "M" | "L";
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CoffeeItem, size?: "S" | "M" | "L") => void;
  updateQuantity: (id: string, size: "S" | "M" | "L", delta: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: "1",
      name: "Caffe Mocha",
      subtitle: "Deep Foam",
      price: 4.53,
      rating: "4.8",
      reviews: "230",
      category: "Machiato",
      description:
        "A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85 ml of fresh milk...",
      size: "M",
      quantity: 1,
    },
  ]);

  const addToCart = (item: CoffeeItem, size: "S" | "M" | "L" = "M") => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        );
      }
      return [...prev, { ...item, size, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, size: "S" | "M" | "L", delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size
            ? { ...i, quantity: i.quantity + delta }
            : i,
        )
        .filter((i) => i.quantity > 0),
    );
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
