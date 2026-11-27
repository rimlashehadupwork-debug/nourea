"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Metal, Product } from "@/data/nouraeData";

export type CartItem = {
  product: Product;
  quantity: number;
  selectedMetal: Metal;
  selectedSize: string;
};

export type AddToCartOptions = {
  quantity?: number;
  selectedMetal?: Metal;
  selectedSize?: string;
};

export type User = {
  name: string;
  email: string;
};

type StoreContextValue = {
  cart: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, options?: AddToCartOptions) => void;
  removeFromCart: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  cartCount: number;
  cartSubtotal: string;

  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  user: User | null;
  signIn: (user: User) => void;
  signOut: () => void;
  hydrated: boolean;
};

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "nourae-cart";
const WISHLIST_KEY = "nourae-wishlist";
const USER_KEY = "nourae-user";

const lineId = (productId: string, metal: string, size: string) =>
  `${productId}::${metal}::${size}`;

const parsePrice = (price: string) =>
  Number(price.replace(/[^0-9]/g, "")) || 0;

const formatPrice = (amount: number) =>
  `Rs. ${amount.toLocaleString("en-PK")}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedCart = window.localStorage.getItem(CART_KEY);
      if (storedCart) setCart(JSON.parse(storedCart));
      const storedWishlist = window.localStorage.getItem(WISHLIST_KEY);
      if (storedWishlist) setWishlistIds(JSON.parse(storedWishlist));
      const storedUser = window.localStorage.getItem(USER_KEY);
      if (storedUser) setUser(JSON.parse(storedUser));
    } catch {
      // ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
  }, [wishlistIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (user) {
      window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(USER_KEY);
    }
  }, [user, hydrated]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (product: Product, options: AddToCartOptions = {}) => {
      const quantity = options.quantity ?? 1;
      const selectedMetal = options.selectedMetal ?? product.metal;
      const selectedSize = options.selectedSize ?? "";
      const id = lineId(product.id, selectedMetal, selectedSize);

      setCart((prev) => {
        const existing = prev.find(
          (item) =>
            lineId(item.product.id, item.selectedMetal, item.selectedSize) ===
            id,
        );
        if (existing) {
          return prev.map((item) =>
            lineId(item.product.id, item.selectedMetal, item.selectedSize) ===
            id
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }
        return [
          ...prev,
          { product, quantity, selectedMetal, selectedSize },
        ];
      });
      setIsCartOpen(true);
    },
    [],
  );

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          lineId(item.product.id, item.selectedMetal, item.selectedSize) !==
          id,
      ),
    );
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          lineId(item.product.id, item.selectedMetal, item.selectedSize) ===
          id
            ? { ...item, quantity: Math.max(0, quantity) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds],
  );

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const signIn = useCallback((nextUser: User) => setUser(nextUser), []);
  const signOut = useCallback(() => setUser(null), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () =>
      formatPrice(
        cart.reduce(
          (sum, item) => sum + parsePrice(item.product.price) * item.quantity,
          0,
        ),
      ),
    [cart],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      cartCount,
      cartSubtotal,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      isSearchOpen,
      openSearch,
      closeSearch,
      user,
      signIn,
      signOut,
      hydrated,
    }),
    [
      cart,
      isCartOpen,
      openCart,
      closeCart,
      addToCart,
      removeFromCart,
      updateQuantity,
      cartCount,
      cartSubtotal,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      isSearchOpen,
      openSearch,
      closeSearch,
      user,
      signIn,
      signOut,
      hydrated,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}