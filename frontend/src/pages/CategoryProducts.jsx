
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ProductCard from "../components/ProductCard"
import { getProducts } from "../services/productService"

const CategoryProducts = ({ category }) => {

  const categoryNames = {
    skincare: "Skincare",
    makeup: "Makeup",
    haircare: "Haircare",
    "body-care": "Body Care",
  }

  const selectedCategory = categoryNames[category]

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()

        const formattedProducts = data.map((product) => ({
          ...product,
          id: product._id,
        }))

        setProducts(formattedProducts)
      } catch (error) {
        console.error("Error fetching products:", error)
        setError("Could not load products. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const filteredProducts = products.filter(
    (product) => product.category === selectedCategory
  )

  return (
    <>
      <Navbar />

      <section className="bg-pink-50 py-16 px-6 md:px-16 min-h-screen">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-pink-600 uppercase tracking-widest font-semibold mb-3">
              Glow & Grace Collection
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              {selectedCategory || "Category Not Found"}
            </h1>

            <p className="text-gray-600 mt-4">
              Discover your beauty favourites.
            </p>
          </div>

          {loading ? (
            <p className="text-center">Loading products...</p>
          ) : error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : !selectedCategory ? (
            <p className="text-center">Category not found.</p>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">
              No products available in this category yet.
            </p>
          )}

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="text-pink-600 font-semibold hover:text-pink-800"
            >
              ← Back to Shop
            </Link>
          </div>

        </div>
      </section>

      <Footer />
    </>
  )
}

export default CategoryProducts
