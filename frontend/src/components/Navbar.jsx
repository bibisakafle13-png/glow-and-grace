
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"

const Navbar = () => {
  const { cartItems } = useCart()
  const navigate = useNavigate()

  const [customer, setCustomer] = useState(() => {
    const savedCustomer = localStorage.getItem("customer")

    try {
      return savedCustomer ? JSON.parse(savedCustomer) : null
    } catch {
      return null
    }
  })

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("customer")
    setCustomer(null)
    navigate("/")
  }

  return (
    <nav className="bg-white shadow-md px-6 md:px-16 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-pink-500">
          Glow & Grace
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-700 hover:text-pink-500">
            Home
          </Link>

          <Link to="/shop" className="text-gray-700 hover:text-pink-500">
            Shop
          </Link>

          <Link to="/categories" className="text-gray-700 hover:text-pink-500">
            Categories
          </Link>

          <Link to="/about" className="text-gray-700 hover:text-pink-500">
            About
          </Link>

          {customer && (
            <Link to="/my-orders" className="text-gray-700 hover:text-pink-500">
              My Orders
            </Link>
          )}

          {customer && (
            <Link to="/profile" className="text-gray-700 hover:text-pink-500">
              My Profile
            </Link>
          )}
        </div>

        {/* Cart and Account */}
        <div className="flex items-center gap-4">
          <button
            className="text-xl hover:text-pink-500"
            aria-label="Wishlist"
          >
            ♡
          </button>

          <Link
            to="/cart"
            className="text-xl relative"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            🛒
            <span className="absolute -top-3 -right-3 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </Link>

          {customer ? (
            <div className="flex items-center gap-3">
              <span className="text-pink-500 font-semibold hidden sm:inline">
                Hi, {customer.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-pink-500 text-white px-5 py-2 rounded-full hover:bg-pink-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="bg-pink-500 text-white px-5 py-2 rounded-full hover:bg-pink-600"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="border border-pink-500 text-pink-500 px-4 py-2 rounded-full hover:bg-pink-50"
              >
                Register
              </Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  )
}

export default Navbar
  