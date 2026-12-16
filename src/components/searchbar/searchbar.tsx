import styles from "./searchbar.module.css";

interface SearchBarProps {
  filterText: string;
  inStockOnly: boolean;
  onFilterTextChange: (value: string) => void;
  onInStockOnlyChange: (checked: boolean) => void;
}

export function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange,
}: SearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        placeholder="Pesquisar produtos..."
        className={styles.searchInput}
        value={filterText}
        onChange={(event) =>
          onFilterTextChange(event.target.value)
        }
      />

      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(event) =>
            onInStockOnlyChange(event.target.checked)
          }
        />
        Mostrar somente produtos disponíveis
      </label>
    </div>
  );
}