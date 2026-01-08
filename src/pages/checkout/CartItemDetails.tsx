import React from "react";
import type { CartItem } from "../../data/carts";
import type { DeliveryOption } from "./CheckoutPage";
import DeliveryOptions from "./DeliveryOptions";
import { formatMoney } from "../../utils/FormatMoney";

const CartItemDetails = ({ cartItem, deliveryOptions, loadCart }: { cartItem: CartItem, deliveryOptions: DeliveryOption[], loadCart: () => Promise<void> }) => {
  
  const deleteCartItem = async () => {
    await fetch(`http://localhost:3000/api/cart-items/${cartItem.productId}`, {
      method: "DELETE",
    });
    await loadCart();
  }

  return (
    <div className="cart-item-details-grid">
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          ${formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:{" "}
            <span className="quantity-label">{cartItem.quantity}</span>
          </span>
          <span className="update-quantity-link link-primary">Update</span>
          <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>Delete</span>
        </div>
      </div>
      
      <DeliveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart}/>
    </div>
  );
};

export default CartItemDetails;
