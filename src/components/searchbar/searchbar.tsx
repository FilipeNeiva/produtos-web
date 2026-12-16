import styles from "./searchbar.module.css";

interface SearchBarProps {
  filterText: string;
  inStockOnly: boolean;
}

export function SearchBar({
  filterText,
  inStockOnly,
}: SearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        placeholder="Pesquisar produtos..."
        className={styles.searchInput}
        value={filterText}
      />

      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          checked={inStockOnly}
        />
        Mostrar somente produtos disponíveis
      </label>
    </div>
  );
}