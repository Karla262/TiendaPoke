import { useParams } from "react-router-dom";
import { products as mock } from "../data/products";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = mock.find(p => p.id === parseInt(id));

  if (!product) return <p>Producto no encontrado.</p>;

  return (
    <main className="product-detail">
      <img src={product.image} alt={product.name} />
      <h1>{product.name}</h1>
      <p>{product.brand}</p>
      <p>{product.shortDesc}</p>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Agregar al carrito</button>
    </main>
  );
}
