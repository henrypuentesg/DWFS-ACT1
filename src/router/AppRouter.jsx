import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing/Landing";
import Home from "../pages/Home/Home";
import BookDetail from "../pages/BookDetail/BookDetail";
import Checkout from "../pages/Checkout/Checkout";
import Cart from "../components/Cart/Cart";
import { CartProvider } from "../context/CartContext";

const AppRouter = () => (
  <BrowserRouter>
    <CartProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<><Home /><Cart /></>} />
        <Route path="/book/:id" element={<><BookDetail /><Cart /></>} />
        <Route path="/checkout" element={<><Checkout /><Cart /></>} />
      </Routes>
    </CartProvider>
  </BrowserRouter>
);

export default AppRouter;