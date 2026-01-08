import Header from "../../components/Header";
import "./HomePage.css";
//import { products } from "../data/products";
import { useEffect, useState } from "react";
import type { ProductType } from "../../data/products";
import type { CartItem } from "../../data/carts";
import ProductsGrid from "./ProductsGrid";

const HomePage = ({cart, loadCart}: {cart: CartItem[], loadCart: () => Promise<void>}) => {
  const [products, setProducts] = useState<ProductType[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
    const response = await fetch("http://localhost:3000/api/products");
    const data: ProductType[] = await response.json(); 
    setProducts(data);
  };
    fetchProducts();
  }, []);
  return (
    <div>
      <title>Ecommerce Project</title>
      <Header cart={cart}/>
      <div className="home-page">
      <ProductsGrid products={products} loadCart={loadCart}/>
      </div>
    </div>
  );
};

export default HomePage;
