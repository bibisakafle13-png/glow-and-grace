
import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ProductCard from "../components/ProductCard"
import { getProducts } from "../services/productService"

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  // Store products from MongoDB
  const [products, setProducts] = useState([])

  // Loading and error states
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // Fetch products when the page loads
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()

        // MongoDB uses _id, while our frontend uses id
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

  const categories = [
    "All",
    "Skincare",
    "Makeup",
    "Haircare",
    "Body Care"
  ]

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <>
      <Navbar />

      <section className="bg-pink-50 py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Our Beauty Collection
            </h1>

            <p className="text-gray-600">
              Discover your favorite beauty essentials.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-10">
            <input
              type="text"
              placeholder="Search beauty products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 rounded-full border border-pink-200 bg-white outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition ${
                  selectedCategory === category
                    ? "bg-pink-600 text-white"
                    : "bg-white text-gray-700 hover:bg-pink-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {loading ? (
              <p className="col-span-full text-center text-gray-500">
                Loading beauty products...
              </p>
            ) : error ? (
              <p className="col-span-full text-center text-red-500">
                {error}
              </p>
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No products found.
              </p>
            )}

          </div>

        </div>
      </section>

      <Footer />
    </>
  )
}

export default Shop
