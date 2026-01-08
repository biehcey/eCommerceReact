import "./OrdersPage.css";
import Header from "../../components/Header";
import type { CartItem } from "../../data/carts";
import { useEffect, useState } from "react";
import type { Order } from "../../data/orders";

import OrdersGrid from "./OrdersGrid";

const OrdersPage = ({ cart }: { cart: CartItem[] }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const response = await fetch(
        "http://localhost:3000/api/orders?expand=products"
      );
      const data: Order[] = await response.json();
      console.log(data);
      setOrders(data);
    };
    fetchOrders();
  }, []);

  return (
    <>
      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} />
      </div>
    </>
  );
};

export default OrdersPage;
