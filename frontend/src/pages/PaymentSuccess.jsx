
import { Link, useSearchParams } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get("orderId")

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-pink-50 flex items-center justify-center px-6 py-12">
        <div className="bg-white max-w-lg w-full rounded-3xl shadow-sm p-10 text-center">

          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl text-green-600">✓</span>
          </div>

          <h1 className="text-3xl font-bold text-green-700 mb-4">
            Payment Successful!
          </h1>

          <p className="text-gray-600 mb-6">
            Thank you for shopping with Glow & Grace.
            Your eSewa payment has been confirmed.
          </p>

          {orderId && (
            <div className="bg-pink-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-500 mb-1">
                Your Order ID
              </p>
              <p className="text-sm font-semibold text-gray-800 break-all">
                {orderId}
              </p>
            </div>
          )}

          <Link
            to="/my-orders"
            className="block w-full bg-pink-600 text-white py-3 rounded-full font-semibold hover:bg-pink-700 transition mb-3"
          >
            View My Orders
          </Link>

          <Link
            to="/shop"
            className="block w-full border border-pink-600 text-pink-600 py-3 rounded-full font-semibold hover:bg-pink-50 transition"
          >
            Continue Shopping
          </Link>

        </div>
      </div>

      <Footer />
    </>
  )
}

export default PaymentSuccess
