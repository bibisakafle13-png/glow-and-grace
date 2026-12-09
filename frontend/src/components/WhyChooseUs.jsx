
const benefits = [
  {
    id: 1,
    icon: "✨",
    title: "Quality Products",
    description:
      "Discover carefully selected beauty products for your everyday routine.",
  },
  {
    id: 2,
    icon: "🔒",
    title: "Secure Payment",
    description:
      "Enjoy a safe and convenient checkout experience.",
  },
  {
    id: 3,
    icon: "🚚",
    title: "Fast Delivery",
    description:
      "Get your favorite beauty essentials delivered to your doorstep.",
  },
  {
    id: 4,
    icon: "💗",
    title: "Customer Support",
    description:
      "We're here to help you with your shopping experience.",
  },
]

const WhyChooseUs = () => {
  return (
    <section className="py-20 px-6 md:px-16 bg-pink-50">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <p className="text-pink-600 uppercase tracking-widest font-semibold mb-3">
            The Glow & Grace Difference
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Choose Us?
          </h2>

          <p className="text-gray-500 mt-4">
            Your beauty and satisfaction are our priority.
          </p>

        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {benefits.map((benefit) => (

            <div
              key={benefit.id}
              className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition duration-300"
            >

              <div className="text-5xl mb-5">
                {benefit.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {benefit.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed">
                {benefit.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default WhyChooseUs
