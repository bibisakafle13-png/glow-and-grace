
import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { useState } from "react"

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product, 1)
    setAdded(true)

    setTimeout(() => {
      setAdded(false)
    }, 1500)
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition">

      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
      </Link>

      <div className="p-5">

        <p className="text-sm text-pink-600 mb-2">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-pink-600">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-500 mt-2">
          {product.description}
        </p>

        <div className="flex items-center gap-3 mt-3">
          <span className="text-xl font-bold text-pink-600">
            Rs. {product.price}
          </span>

          {product.oldPrice && (
            <span className="text-gray-400 line-through">
              Rs. {product.oldPrice}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full mt-5 bg-pink-600 text-white py-3 rounded-full hover:bg-pink-700 transition"
        >
          {added ? "Added to Cart ✓" : "Add to Cart"}
        </button>

      </div>
    </div>
  )
}

export default ProductCard
