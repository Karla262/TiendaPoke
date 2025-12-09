import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/products?search=${query}`);
    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit} className="searchbar">
      <input
        type="text"
        placeholder="Buscando…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="searchbar__input"
      />
      <button type="submit" className="searchbar__btn">Buscar</button>
    </form>
  );
}
