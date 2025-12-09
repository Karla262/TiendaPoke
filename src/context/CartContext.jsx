// src/context/CartContext.jsx
import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage("cart", []);

  const addToCart = (product) => {
    const existing = cart.find((c) => c.id === product.id);
    const next = existing
      ? cart.map((c) => (c.id === product.id ? { ...c, qty: c.qty + 1 } : c))
      : [...cart, { ...product, qty: 1 }];
    setCart(next);
  };

  const increase = (id) =>
    setCart(cart.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item)));

  const decrease = (id) =>
    setCart(cart.map((item) => (item.id === id ? { ...item, qty: Math.max(1, item.qty - 1) } : item)));

  const remove = (id) => setCart(cart.filter((item) => item.id !== id));

  const clear = () => setCart([]);

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, increase, decrease, remove, clear, totalQty, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
