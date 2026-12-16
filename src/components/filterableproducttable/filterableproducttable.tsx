import type { Product } from "../../types/product";
import { SearchBar } from "../searchbar/searchbar";
import { ProductTable } from "../producttable/producttable";
import styles from "./FilterableProductTable.module.css";

interface FilterableProductTableProps {
  products: Product[];
}

export function FilterableProductTable({
  products,
}: FilterableProductTableProps) {
  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1>Catálogo de Produtos</h1>
        <p>Consulte nossos produtos e seus preços.</p>
      </header>

      <SearchBar />

      <ProductTable products={products} />
    </main>
  );
}