import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getProductById, type Product } from "~/data/products";

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (productId: string, size: string) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  getCartItemProduct: (item: CartItem) => Product | undefined;
}

const CartContext = createContext<CartContextType | null>(null);

const CART_STORAGE_KEY = "crocs-mongolia-cart";

function loadCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCartToStorage(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [initialized, setInitialized] = useState(false);

  // Load from localStorage on mount (client-side only)
  useEffect(() => {
    setItems(loadCartFromStorage());
    setInitialized(true);
  }, []);

  // Persist to localStorage whenever items change
  useEffect(() => {
    if (initialized) {
      saveCartToStorage(items);
    }
  }, [items, initialized]);

  function addToCart(productId: string, size: string) {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.productId === productId && i.size === size
      );
      if (existing) {
        return prev.map((i) =>
          i.productId === productId && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { productId, size, quantity: 1 }];
    });
  }

  function removeFromCart(productId: string, size: string) {
    setItems((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.size === size)
      )
    );
  }

  function updateQuantity(productId: string, size: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId && i.size === size
          ? { ...i, quantity }
          : i
      )
    );
  }

  function clearCart() {
    setItems([]);
  }

  function getCartTotal(): number {
    return items.reduce((total, item) => {
      const product = getProductById(item.productId);
      return total + (product?.price ?? 0) * item.quantity;
    }, 0);
  }

  function getCartCount(): number {
    return items.reduce((count, item) => count + item.quantity, 0);
  }

  function getCartItemProduct(item: CartItem): Product | undefined {
    return getProductById(item.productId);
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        getCartItemProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
