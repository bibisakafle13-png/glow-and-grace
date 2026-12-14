
import { useParams } from "react-router-dom"
import { useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import products from "../data/products"
import { useCart } from "../context/CartContext"

const ProductDetails = () => {
  const { id } = useParams()
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const product = products.find(
    (item) => item.id === Number(id)
  )

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold">
            Product Not Found
          </h1>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />

      <section className="bg-pink-50 py-16 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover rounded-2xl"
          />

          <div>
            <p className="text-pink-600 mb-3">
              {product.category}
            </p>

            <h1 className="text-4xl font-bold text-gray-800 mb-5">
              {product.name}
            </h1>

            <p className="text-gray-600 leading-7 mb-6">
              {product.description}
            </p>

            <div className="flex gap-4 items-center mb-8">
              <span className="text-3xl font-bold text-pink-600">
                Rs.{product.price}
              </span>

              {product.oldPrice && (
                <span className="text-xl text-gray-400 line-through">
                  Rs.{product.oldPrice}
                </span>
              )}
            </div>

           {/* Quantity Selection */}
<div className="mb-6">
  <p className="font-semibold text-gray-700 mb-3">
    Quantity
  </p>

  <div className="flex items-center gap-4">
    <button
      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
      className="bg-white border px-4 py-2 rounded-lg"
    >
      -
    </button>

    <span className="text-xl font-semibold">
      {quantity}
    </span>

    <button
      onClick={() => setQuantity((prev) => prev + 1)}
      className="bg-white border px-4 py-2 rounded-lg"
    >
      +
    </button>
  </div>
</div>


<button
  onClick={() => {
    addToCart(product, quantity)
    setAdded(true)
  }}
  className="bg-pink-600 text-white px-10 py-4 rounded-full hover:bg-pink-700 transition"
>
  {added ? "Added to Cart ✓" : "Add to Cart"}
</button>

          </div>

        </div>
      </section>

      <Footer />
    </>
  )
}

export default ProductDetails
