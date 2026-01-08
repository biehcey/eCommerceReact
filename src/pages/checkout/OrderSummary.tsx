import React from "react";
import type { CartItem } from "../../data/carts";
import type { DeliveryOption } from "./CheckoutPage";
import CartItemDetails from "./CartItemDetails";

const OrderSummary = ({
  cart,
  deliveryOptions,
  loadCart,
}: {
  cart: CartItem[],
  deliveryOptions: DeliveryOption[],
  loadCart: () => Promise<void>
}) => {
  return (
    <div className="order-summary">
      {cart.map((cartItem) => {
        return (
          <div key={cartItem.id} className="cart-item-container">
            <CartItemDetails cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
          </div>
        );
      })}
    </div>
  );
};

export default OrderSummary;
