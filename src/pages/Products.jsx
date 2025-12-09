import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { products as mock } from "../data/products";
import ProductList from "../components/ProductList/ProductList";
import useFilterProducts from "../hooks/useFilterProducts";
import { useCart } from "../context/CartContext";

export default function Products() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const initialQuery = params.get("search") || "";
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(params.get("category") || "");

  const { addToCart } = useCart();

  useEffect(() => setItems(mock), []);

  useEffect(() => {
    const p = new URLSearchParams();
    if (query) p.set("search", query);
    if (category) p.set("category", category);
    navigate({ pathname: "/products", search: p.toString() }, { replace: true });
  }, [query, category, navigate]);

  const filtered = useFilterProducts(items, query, category);

  const categories = Array.from(new Set(mock.map((p) => p.category)));

  return (
    <main className="products-page">
      <header className="products-page__header">
        <h1 className="products-page__title">Productos</h1>
        <div className="products-page__controls">
          <input
            className="searchbar__input"
            placeholder="Buscar productos..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="filter__select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Todas</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </header>

      <ProductList items={filtered} onAddToCart={addToCart} />
    </main>
  );
}
