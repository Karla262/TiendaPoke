// src/pages/Cart.jsx
import { useCart } from "../context/CartContext";
import "./cart.css";

export default function Cart() {
  const { cart, increase, decrease, remove, clear, totalQty, totalPrice } = useCart();

  return (
    <main className="cart-page">
      {/* Lista de productos */}
      <section className="cart-page__list">
        <h1 className="cart-page__title">Carrito</h1>

        {cart.length === 0 && <p className="cart-page__empty">El carrito está vacío.</p>}

        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img className="cart-item__img" src={item.image} alt={item.name} />

            <div className="cart-item__info">
              <h3 className="cart-item__name">{item.name}</h3>
              <p className="cart-item__brand">{item.brand}</p>
              <p className="cart-item__price">${item.price}</p>

              <div className="cart-item__actions">
                <button className="cart-item__btn" onClick={() => decrease(item.id)} disabled={item.qty === 1}>
                  -
                </button>
                <span className="cart-item__qty">{item.qty}</span>
                <button className="cart-item__btn" onClick={() => increase(item.id)}>
                  +
                </button>
                <button className="cart-item__btn cart-item__btn--remove" onClick={() => remove(item.id)}>
                  Quitar
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Resumen del carrito */}
      {cart.length > 0 && (
        <aside className="cart-summary">
          <h2 className="cart-summary__title">Resumen</h2>
          <div className="cart-summary__row">
            <span>Artículos:</span>
            <span>{totalQty}</span>
          </div>
          <div className="cart-summary__row cart-summary__total">
            <span>Total:</span>
            <span>${totalPrice}</span>
          </div>

          <button className="cart-summary__btn">Finalizar compra</button>
          <button className="cart-summary__btn cart-summary__btn--clear" onClick={clear}>
            Vaciar carrito
          </button>
        </aside>
      )}
    </main>
  );
}
