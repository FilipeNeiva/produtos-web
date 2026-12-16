import styles from "./searchbar.module.css";

export function SearchBar() {
  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        placeholder="Pesquisar produtos..."
        className={styles.searchInput}
      />

      <label className={styles.checkboxLabel}>
        <input type="checkbox" />
        Mostrar somente produtos disponíveis
      </label>
    </div>
  );
}