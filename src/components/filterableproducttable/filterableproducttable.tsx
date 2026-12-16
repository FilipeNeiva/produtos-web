import { useState } from "react";
import type { Product } from "../../types/product";
import { SearchBar } from "../searchbar/searchbar";
import { ProductTable } from "../producttable/producttable";
import styles from "./filterableproducttable.module.css";

interface FilterableProductTableProps {
  products: Product[];
}

export function FilterableProductTable({
  products,
}: FilterableProductTableProps) {
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1>Catálogo de Produtos</h1>
        <p>Consulte nossos produtos e seus preços.</p>
      </header>

      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly}
      />

      <ProductTable
        products={products}
        filterText={filterText}
        inStockOnly={inStockOnly}
      />
    </main>
  );
}