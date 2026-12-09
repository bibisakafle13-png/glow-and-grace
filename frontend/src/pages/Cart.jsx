
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { useCart } from "../context/CartContext"
import { Link } from "react-router-dom"

const Cart = () => {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useCart()

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-pink-50 px-6 py-12">
        <div className="max-w-6xl mx-auto">

          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            Your Shopping Cart
          </h1>

          {cartItems.length === 0 ? (
            <p className="text-gray-600 text-lg">
              Your cart is empty. Start shopping!
            </p>
          ) : (
            <div className="bg-white rounded-2xl p-6 shadow-sm">

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row justify-between items-center border-b py-5 gap-4"
                >
                  <div>
                    <h2 className="font-semibold text-lg">
                      {item.name}
                    </h2>

                    <p className="text-gray-500">
                      ${item.price} each
                    </p>
                  </div>

                  <div className="flex items-center gap-4">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-pink-100 text-pink-700 px-3 py-1 rounded-lg"
                    >
                      −
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-pink-100 text-pink-700 px-3 py-1 rounded-lg"
                    >
                      +
                    </button>

                  </div>

                  <p className="font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 font-medium"
                  >
                    Remove
                  </button>

                </div>
              ))}

              
<div className="text-right mt-6">
  <h2 className="text-2xl font-bold">
    Total: ${total.toFixed(2)}
  </h2>

  <Link
    to="/checkout"
    className="inline-block mt-5 bg-pink-600 text-white px-8 py-3 rounded-full hover:bg-pink-700 transition"
  >
    Proceed to Checkout
  </Link>
</div>
 


<div className="mt-8">
  <Link
    to="/shop"
    className="inline-block bg-pink-100 text-pink-700 px-8 py-3 rounded-full font-semibold hover:bg-pink-200 transition"
  >
    ← Continue Shopping
  </Link>
</div>


            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  )
}

export default Cart
