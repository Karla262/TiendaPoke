// src/components/ProductCard.jsx
import { Link } from "react-router-dom";
import "./ProductCard.css";

export default function ProductCard({ product, onAddToCart }) {
  const { id, name, price, image } = product;

  return (
    <div className="product-card">
      <img
        src={image}
        alt={name}
        className="product-card__image"
      />

      <div className="product-card__info">
        <h3 className="product-card__title">{name}</h3>
        <p className="product-card__price">${price}</p>

        <button
          className="product-card__btn"
          onClick={() => onAddToCart(product)}
        >
          Agregar al carrito
        </button>

        {/* Enlace al detalle del producto */}
        <Link to={`/products/${id}`} className="product-card__detail">
          Ver detalle
        </Link>
      </div>
    </div>
  );
}
