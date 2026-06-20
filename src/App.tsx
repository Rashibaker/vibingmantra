import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AppLayout } from "./components/AppLayout";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { CategoryDetail } from "./pages/CategoryDetail";
import { ProductDetail } from "./pages/ProductDetail";
import { CartPage } from "./pages/CartPage";
import { About } from "./pages/About";
import { RitualGuide } from "./pages/RitualGuide";
import { Contact } from "./pages/Contact";
import { SpiritualTattoo } from "./pages/SpiritualTattoo";

const App: React.FC = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* Shared Header/Footer Layout Shell */}
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            
            {/* Catalog Routes */}
            <Route path="shop" element={<Shop />} />
            <Route path="category/:slug" element={<CategoryDetail />} />
            <Route path="product/:slug" element={<ProductDetail />} />
            
            {/* Interactive Cart */}
            <Route path="cart" element={<CartPage />} />
            
            {/* Editorial / Info Routes */}
            <Route path="about" element={<About />} />
            <Route path="ritual-guide" element={<RitualGuide />} />
            <Route path="tattoo-design" element={<SpiritualTattoo />} />
            <Route path="contact" element={<Contact />} />
            
            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;
