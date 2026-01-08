import React from "react";
import type { DeliveryOption } from "./CheckoutPage";
import type { CartItem } from "../../data/carts";

const DeliveryDate = ({deliveryOptions, cartItem}: {deliveryOptions: DeliveryOption[], cartItem: CartItem}) => {
  const deliveryOption = deliveryOptions.find(
    (delivery) => delivery.id === cartItem.deliveryOptionId
  );
  return (
    <div className="delivery-date">
      {deliveryOption ? deliveryOption.deliveryDays : "Not found"}
    </div>
  );
};

export default DeliveryDate;
