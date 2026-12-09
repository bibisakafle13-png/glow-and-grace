import { Link } from "react-router-dom"
const categories = [
  {
    id: 1,
    name: "Skincare",
    icon: "🧴",
    description: "Care for your natural glow",
    color: "bg-pink-100",
  },
  {
    id: 2,
    name: "Makeup",
    icon: "💄",
    description: "Express your beauty",
    color: "bg-purple-100",
  },
  {
    id: 3,
    name: "Haircare",
    icon: "🧖‍♀️",
    description: "Love your hair",
    color: "bg-orange-100",
  },
  {
    id: 4,
    name: "Body Care",
    icon: "🧼",
    description: "Pamper yourself",
    color: "bg-yellow-100",
  },
]

const Categories = () => {
  return (
    <section className="py-20 px-6 md:px-16 bg-white">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <p className="text-pink-600 uppercase tracking-widest font-semibold mb-3">
            Explore Our Collection
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Shop By Category
          </h2>

          <p className="text-gray-500 mt-4">
            Find everything you need for your beauty routine.
          </p>

        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {categories.map((category) => (

            <div
              key={category.id}
              className={`${category.color} rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-2 transition duration-300 cursor-pointer`}
            >

              <div className="text-6xl mb-5">
                {category.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {category.name}
              </h3>

              <p className="text-gray-600 text-sm">
                {category.description}
              </p>

             <Link
  to={`/${category.name.toLowerCase().replace(" ", "-")}`}
  className="inline-block mt-5 text-pink-600 font-semibold hover:text-pink-800"
>
  Explore Now →
</Link>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Categories
