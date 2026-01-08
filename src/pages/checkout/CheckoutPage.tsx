import "./CheckoutPage.css";
import CheckoutHeader from "./CheckoutHeader";
import type { CartItem } from "../../data/carts";
import { useEffect, useState } from "react";
import OrderSummary from "./OrderSummary";
import PaymentSummary from "./PaymentSummary";

export interface DeliveryOption {
  id: string;
  deliveryDays: number;
  priceCents: number;
  createdAt: string;
  updatedAt: string;
  estimatedDeliveryTimeMs: number;
}

export interface PaymentSummaryType {
  totalItems: number;
  productCostCents: number;
  shippingCostCents: number;
  totalCostBeforeTaxCents: number;
  taxCents: number;
  totalCostCents: number;
}

const CheckoutPage = ({ cart, loadCart }: { cart: CartItem[], loadCart: () => Promise<void> }) => {
  const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOption[]>([]);
  const [paymentSummary, setPaymentSummary] = useState<PaymentSummaryType | null>(
    null
  );

  useEffect(() => {
    const fetchDeliveryOptions = async () => {
      const data = await fetch(
        "http://localhost:3000/api/delivery-options?expand=estimatedDeliveryTime"
      );
      const response: DeliveryOption[] = await data.json();
      console.log(response);
      setDeliveryOptions(response);
    };
    const fetchPaymentSummary = async () => {
      const data = await fetch("http://localhost:3000/api/payment-summary");
      const response = await data.json();
      setPaymentSummary(response);
    };
    fetchDeliveryOptions();
    fetchPaymentSummary();
  }, [cart]);
  return (
    <>
      <title>Checkout</title>
      <CheckoutHeader cart={cart}/>
      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart}/>
          {paymentSummary && (
            <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
          )}
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;
