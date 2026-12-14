
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { useCart } from "../context/CartContext"
import { useState } from "react"
import { Link } from "react-router-dom"

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000"

const Checkout = () => {
  const { cartItems, clearCart } = useCart()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  })

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [orderSuccess, setOrderSuccess] = useState(false)
  const [orderNumber, setOrderNumber] = useState("")
  const [confirmedTotal, setConfirmedTotal] = useState(0)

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
      const token = localStorage.getItem("token")

      if (!token) {
        throw new Error("Please log in before placing your order.")
      }

      // Save total before clearing the cart
      const orderTotal = total

      // Cash on Delivery
      if (paymentMethod === "Cash on Delivery") {
        const orderData = {
          phone: formData.phone,
          address: formData.address,
          items: cartItems.map((item) => ({
            productId: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image
          })),
          paymentMethod: "Cash on Delivery"
        }

        const response = await fetch(`${API_URL}/api/orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(orderData)
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || "Failed to place order.")
        }

        setConfirmedTotal(Number(data.order.totalAmount ?? orderTotal))
        setOrderNumber(data.order._id)
        clearCart()
        setOrderSuccess(true)
      }

      // eSewa Online Payment
      else {
        const paymentData = {
          phone: formData.phone,
          address: formData.address,
          items: cartItems.map((item) => ({
            productId: item.id,
            quantity: item.quantity
          }))
        }

        const response = await fetch(`${API_URL}/api/esewa/initiate`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(paymentData)
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || "Could not start eSewa payment.")
        }

        // Submit signed payment form to eSewa
        const paymentForm = document.createElement("form")
        paymentForm.method = "POST"
        paymentForm.action = data.paymentUrl

        Object.entries(data.paymentData).forEach(([key, value]) => {
          const input = document.createElement("input")
          input.type = "hidden"
          input.name = key
          input.value = value
          paymentForm.appendChild(input)
        })

        document.body.appendChild(paymentForm)
        paymentForm.submit()
      }
    } catch (error) {
      setError(error.message || "Something went wrong.")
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

              <div className="text-5xl text-green-600 mb-4">
                ✓
              </div>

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

              <p className="text-gray-600 mt-2 font-semibold">
                Amount: Rs. {confirmedTotal.toFixed(2)}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
                <Link
                  to="/my-orders"
                  className="bg-pink-600 text-white px-6 py-3 rounded-full hover:bg-pink-700 transition"
                >
                  View My Orders
                </Link>

                <Link
                  to="/shop"
                  className="border border-pink-600 text-pink-600 px-6 py-3 rounded-full hover:bg-pink-50 transition"
                >
                  Continue Shopping
                </Link>
              </div>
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
                  className="w-full border p-3 rounded-lg mb-6"
                />

                <h2 className="text-xl font-semibold mb-4">
                  Select Payment Method
                </h2>

                <label className="flex items-center gap-3 border rounded-lg p-4 mb-3 cursor-pointer hover:border-pink-500">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={paymentMethod === "Cash on Delivery"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-pink-600"
                  />
                  <span className="font-medium">
                    Cash on Delivery
                  </span>
                </label>

                <label className="flex items-center gap-3 border rounded-lg p-4 mb-6 cursor-pointer hover:border-pink-500">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="eSewa"
                    checked={paymentMethod === "eSewa"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-pink-600"
                  />
                  <span className="font-medium">
                    Pay Online with eSewa
                  </span>
                </label>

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
                  {loading
                    ? "Please wait..."
                    : paymentMethod === "eSewa"
                    ? "Continue to eSewa"
                    : "Place Order"}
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
                        Rs. {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))
                )}

                <div className="flex justify-between mt-6 text-xl font-bold">
                  <span>Total</span>
                  <span>Rs. {total.toFixed(2)}</span>
                </div>

                <p className="text-sm text-gray-500 mt-3">
                  All prices are in Nepalese Rupees (NPR).
                </p>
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
