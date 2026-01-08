import './App.css'
import HomePage from './pages/home/HomePage.tsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import CheckoutPage from './pages/checkout/CheckoutPage.tsx';
import OrdersPage from './pages/orders/OrdersPage.tsx';
import TrackingPage from './pages/TrackingPage.tsx';
import type { CartItem } from './data/carts.ts';
import { useEffect, useState } from 'react';

function App() {

  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const fetchCartItems = async () => {
      const response = await fetch ("http://localhost:3000/api/cart-items?expand=product");
      const data: CartItem[] = await response.json();
      setCartItems(data);
    };

  useEffect(() => {
    fetchCartItems();
  }, []);

  const router = createBrowserRouter([
  {
    path: "/checkout",
    element: <CheckoutPage cart={cartItems} loadCart={fetchCartItems}/>
  },
  {
    path:"/",
    element:<HomePage cart={cartItems} loadCart={fetchCartItems}/>
  },
  {
    path:"/orders",
    element:<OrdersPage cart={cartItems}/>
  },
  {
    path:"/tracking/:orderId/:productId",
    element:<TrackingPage cart={cartItems}/>
  }
])
  

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
