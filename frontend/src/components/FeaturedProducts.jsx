
const products = [
  {
    id: 1,
    name: "Hydrating Face Serum",
    category: "Skincare",
    price: 850,
    oldPrice: 1000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600",
  },
  {
    id: 2,
    name: "Luxury Lipstick",
    category: "Makeup",
    price: 650,
    oldPrice: 800,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
  },
  {
    id: 3,
    name: "Daily Face Moisturizer",
    category: "Skincare",
    price: 950,
    oldPrice: 1100,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
  },
  {
    id: 4,
    name: "Premium Beauty Cream",
    category: "Body Care",
    price: 750,
    oldPrice: 900,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600",
  },
]

const FeaturedProducts = () => {
  return (
    <section className="py-20 px-6 md:px-16 bg-pink-50">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-pink-600 font-semibold uppercase tracking-widest mb-3">
            Our Best Sellers
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Featured Products
          </h2>

          <p className="text-gray-500 mt-4">
            Discover our most loved beauty essentials.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >

              {/* Product Image */}
              <div className="relative bg-pink-100 h-64">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                <span className="absolute top-4 left-4 bg-pink-600 text-white text-xs px-3 py-1 rounded-full">
                  Sale
                </span>
              </div>

              {/* Product Information */}
              <div className="p-5">

                <p className="text-sm text-pink-600 mb-2">
                  {product.category}
                </p>

                <h3 className="text-lg font-semibold text-gray-800">
                  {product.name}
                </h3>

                <p className="text-yellow-500 mt-2">
                  ★★★★★ <span className="text-gray-500 text-sm">
                    ({product.rating})
                  </span>
                </p>

                <div className="flex items-center gap-3 mt-3">
                  <span className="text-pink-600 font-bold text-lg">
                    Rs. {product.price}
                  </span>

                  <span className="text-gray-400 line-through text-sm">
                    Rs. {product.oldPrice}
                  </span>
                </div>

                <button className="w-full mt-5 bg-pink-600 text-white py-3 rounded-full hover:bg-pink-700 transition">
                  Add to Cart
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
