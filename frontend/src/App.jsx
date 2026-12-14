
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Shop from "./pages/Shop"
import CategoriesPage from "./pages/CategoriesPage"
import About from "./pages/About"
import ProductDetails from "./pages/ProductDetails"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import Admin from "./pages/Admin"
import Register from "./pages/Register"
import Login from "./pages/Login"
import MyOrders from "./pages/MyOrders"
import Profile from "./pages/Profile"
import CategoryProducts from "./pages/CategoryProducts"
import PaymentSuccess from "./pages/PaymentSuccess"
import PaymentFailure from "./pages/PaymentFailure"

import { CartProvider } from "./context/CartContext"
import BackendTest from "./BackendTest"
import BeautyAssistant from "./components/BeautyAssistant"

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/about" element={<About />} />

          {/* Product Pages */}
          <Route path="/product/:id" element={<ProductDetails />} />

          {/* Shopping Pages */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* Customer Pages */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/profile" element={<Profile />} />

          {/* Payment Pages */}
          <Route
            path="/payment-success"
            element={<PaymentSuccess />}
          />
          <Route
            path="/payment-failure"
            element={<PaymentFailure />}
          />

          {/* Category Pages */}
          <Route
            path="/skincare"
            element={<CategoryProducts category="skincare" />}
          />
          <Route
            path="/makeup"
            element={<CategoryProducts category="makeup" />}
          />
          <Route
            path="/haircare"
            element={<CategoryProducts category="haircare" />}
          />
          <Route
            path="/body-care"
            element={<CategoryProducts category="body-care" />}
          />

          {/* Admin and Testing */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/backend-test" element={<BackendTest />} />
        </Routes>

        {/* Beauty AI Assistant */}
        <BeautyAssistant />
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
