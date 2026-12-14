
import { Link, useSearchParams } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const PaymentFailure = () => {
  const [searchParams] = useSearchParams()
  const reason = searchParams.get("reason")

  const isPending = reason === "cancelled-or-pending"

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-pink-50 flex items-center justify-center px-6 py-12">
        <div className="bg-white max-w-lg w-full rounded-3xl shadow-sm p-10 text-center">

          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl text-red-600">!</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {isPending ? "Payment Not Confirmed" : "Payment Unsuccessful"}
          </h1>

          <p className="text-gray-600 mb-6">
            {isPending
              ? "Your payment may still be processing or may have been cancelled. Please check your order status before trying again."
              : "We could not confirm your payment. Please check your order status or contact our support team if money was deducted."}
          </p>

          <Link
            to="/my-orders"
            className="block w-full bg-pink-600 text-white py-3 rounded-full font-semibold hover:bg-pink-700 transition mb-3"
          >
            Check My Orders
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

export default PaymentFailure
