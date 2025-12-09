import ProductCard from "../ProductCard/ProductCard";

export default function ProductList({ items, onAddToCart }) {
  return (
    <div className="product-list">
      {items.length === 0 && (
        <p className="product-list__empty">No se encontraron productos.</p>
      )}

      {items.map((prod) => (
        <ProductCard
          key={prod.id}
          product={prod}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
