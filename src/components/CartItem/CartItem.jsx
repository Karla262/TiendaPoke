// src/components/CartItem/CartItem.jsx
import React from "react";
import "./CartItem.css";

export default function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <div className="cart-item">
      <img className="cart-item__img" src={item.image} alt={item.name} />
      <div className="cart-item__body">
        <h4 className="cart-item__title">{item.name}</h4>
        <p className="cart-item__brand">{item.brand}</p>
        <div className="cart-item__controls">
          <label>
            Cant:
            <input
              className="cart-item__qty"
              type="number"
              min="1"
              value={item.qty}
              onChange={(e) => onChangeQty(item.id, Math.max(1, Number(e.target.value)))}
            />
          </label>
          <button className="cart-item__remove" onClick={() => onRemove(item.id)}>Eliminar</button>
        </div>
      </div>
      <div className="cart-item__price">
        ${(item.price * item.qty).toFixed(2)}
      </div>
    </div>
  );
}
