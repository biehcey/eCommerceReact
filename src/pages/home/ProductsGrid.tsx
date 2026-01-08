import type { ProductType } from "../../data/products";
import Product from "./Product";

const ProductsGrid = ({
  products,
  loadCart,
}: {
  products: ProductType[];
  loadCart: () => Promise<void>;
}) => {

  return (
    <div className="products-grid">
      {products.map((product) => {
        return (
          <Product key={product.id} product={product} loadCart={loadCart} />
        );
      })}
    </div>
  );
};

export default ProductsGrid;
