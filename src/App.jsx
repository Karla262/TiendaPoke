import { useState } from "react";
import ProductList from "./components/ProductList/ProductList";
import Cart from "./components/Cart/Cart";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  // ➕ Agregar al carrito
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // ❌ Eliminar del carrito
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 🔢 Actualizar cantidad
  const updateQty = (id, qty) => {
    if (qty <= 0) return;
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Number(qty) } : item
      )
    );
  };

  return (
    <div className="app-container">
      <h1>Mi Tienda</h1>

      {/* Lista de productos */}
      <ProductList onAddToCart={addToCart} />

      {/* Carrito */}
      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
        updateQty={updateQty}
      />
    </div>
  );
}

export default A
