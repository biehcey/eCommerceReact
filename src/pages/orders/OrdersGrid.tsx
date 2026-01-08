import type { Order } from "../../data/orders";
import OrdersHeader from "./OrdersHeader";
import OrderDetailsGrid from "./OrderDetailsGrid";

const OrdersGrid = ({ orders }: { orders: Order[]}) => {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div key={order.id} className="order-container">
            <OrdersHeader order={order} />
            <OrderDetailsGrid order={order} />
          </div>
        );
      })}
    </div>
  );
};

export default OrdersGrid;
