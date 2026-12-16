import type { Product } from "../../types/product";
import styles from "./producttable.module.css";

interface ProductRowProps {
  product: Product;
}

export function ProductRow({ product }: ProductRowProps) {
  return (
    <tr className={styles.productRow}>
      <td>
        <span className={!product.stocked ? styles.unavailable : ""}>
          {product.name}
        </span>
      </td>

      <td className={styles.price}>{product.price}</td>
    </tr>
  );
}