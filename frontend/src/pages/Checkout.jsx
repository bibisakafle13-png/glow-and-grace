
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { useCart } from "../context/CartContext"
import { useState } from "react"

const Checkout = () => {
  const { cartItems, clearCart } = useCart()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [orderSuccess, setOrderSuccess] = useState(false)
  const [orderNumber, setOrderNumber] = useState("")

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (cartItems.length === 0) {
      setError("Your cart is empty.")
      return
    }

    setLoading(true)
    setError("")

    try {
      const orderData = {
        customerName: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,

        items: cartItems.map((item) => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),

        totalAmount: total,
        paymentMethod: "Cash on Delivery"
      }

      const response = await fetch(
        "http://https://glow-and-grace-api.onrender.com/api/orders",
        {
          method: "POST",
          headers: {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${localStorage.getItem("token")}`
},
          body: JSON.stringify(orderData)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order")
      }

      setOrderNumber(data.order._id)
      clearCart()
      setOrderSuccess(true)

    } catch (error) {
      setError(error.message || "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-pink-50 px-6 py-12">
        <div className="max-w-4xl mx-auto">

          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            Checkout
          </h1>

          {orderSuccess ? (
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <h2 className="text-3xl font-bold text-pink-700 mb-4">
                Thank You for Your Order!
              </h2>

              <p className="text-gray-600 mb-4">
                Your order has been successfully placed.
              </p>

              <p className="text-sm text-gray-500 break-all">
                Order ID: {orderNumber}
              </p>

              <p className="text-gray-600 mt-4">
                Payment Method: Cash on Delivery
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">

              <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-2xl shadow-sm"
              >
                <h2 className="text-2xl font-semibold mb-6">
                  Shipping Details
                </h2>

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg mb-4"
                />

                <textarea
                  name="address"
                  placeholder="Shipping Address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full border p-3 rounded-lg mb-4"
                />

                {error && (
                  <p className="text-red-600 mb-4">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={cartItems.length === 0 || loading}
                  className="w-full bg-pink-600 text-white py-3 rounded-full hover:bg-pink-700 transition disabled:opacity-50"
                >
                  {loading ? "Placing Order..." : "Place Order"}
                </button>
              </form>

              <div className="bg-white p-6 rounded-2xl shadow-sm h-fit">
                <h2 className="text-2xl font-semibold mb-6">
                  Your Order
                </h2>

                {cartItems.length === 0 ? (
                  <p className="text-gray-500">
                    Your cart is empty.
                  </p>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between border-b py-3 gap-3"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>

                      <span>
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))
                )}

                <div className="flex justify-between mt-6 text-xl font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Checkout
