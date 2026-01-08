import React from "react";
import type { DeliveryOption } from "./CheckoutPage";
import type { CartItem } from "../../data/carts";
import { formatMoney } from "../../utils/FormatMoney";
import dayjs from "dayjs";

const DeliveryOptions = ({
  deliveryOptions,
  cartItem,
  loadCart,
}: {
  deliveryOptions: DeliveryOption[];
  cartItem: CartItem;
  loadCart: () => Promise<void>;
}) => {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        let priceString = "FREE Shipping";

        if (deliveryOption.priceCents != 0) {
          priceString = `${formatMoney(deliveryOption.priceCents)} - Shipping`;
        }

        const updateDeliveryOption = async () => {
          await fetch(
            `http://localhost:3000/api/cart-items/${cartItem.productId}`,
            {
              method: "PUT",
              body: JSON.stringify({
                deliveryOptionId: deliveryOption.id,
              }),
              headers: {
                "Content-type": "application/json; charset=UTF-8",
              },
            }
          );
          await loadCart();
        };

        return (
          <div
            key={deliveryOption.id}
            className="delivery-option"
            onClick={updateDeliveryOption}
          >
            <input
              type="radio"
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              onChange={() => {}}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D"
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DeliveryOptions;
