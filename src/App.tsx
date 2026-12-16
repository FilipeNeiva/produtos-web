import { FilterableProductTable } from "./components/filterableproducttable/filterableproducttable";
import { PRODUCTS } from "./data/products";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.app}>
      <FilterableProductTable products={PRODUCTS} />
    </div>
  );
}

export default App;