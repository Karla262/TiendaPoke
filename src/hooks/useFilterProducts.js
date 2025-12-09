import { useMemo } from "react";

export default function useFilterProducts(items, query, category) {
  return useMemo(() => {
    return items.filter((p) => {
      const q = query.toLowerCase();
      const inQuery = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q);
      const inCategory = !category || p.category === category;
      return inQuery && inCategory;
    });
  }, [items, query, category]);
}
