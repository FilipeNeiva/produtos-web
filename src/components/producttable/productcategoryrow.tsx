import styles from "./producttable.module.css";

interface ProductCategoryRowProps {
  category: string;
}

export function ProductCategoryRow({
  category,
}: ProductCategoryRowProps) {
  return (
    <tr className={styles.categoryRow}>
      <th colSpan={2}>{category}</th>
    </tr>
  );
}