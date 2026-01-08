import type { ProductType } from "./products";

export interface OrderProduct {
    productId: string;
    quantity: number;
    estimatedDeliveryTimeMs: number;
    product: ProductType;
}

export interface Order {
    id: string,
    orderTimeMs: number,
    totalCostCents: number,
    products: OrderProduct[],
}