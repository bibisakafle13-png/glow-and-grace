
const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Skincare Customer",
    initial: "S",
    rating: 5,
    review:
      "I love the skincare collection! The shopping experience is simple and the product selection is lovely.",
  },
  {
    id: 2,
    name: "Emily Davis",
    role: "Makeup Customer",
    initial: "E",
    rating: 5,
    review:
      "I found some beautiful makeup products here. The website is easy to navigate and looks amazing!",
  },
  {
    id: 3,
    name: "Sophia Wilson",
    role: "Beauty Customer",
    initial: "S",
    rating: 4,
    review:
      "A lovely place to explore beauty essentials. I'm looking forward to discovering more products!",
  },
]

const Testimonials = () => {
  return (
    <section className="py-20 px-6 md:px-16 bg-white">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <p className="text-pink-600 uppercase tracking-widest font-semibold mb-3">
            Customer Love
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            What Our Customers Say
          </h2>

          <p className="text-gray-500 mt-4">
            See what people think about Glow & Grace.
          </p>

        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {testimonials.map((testimonial) => (

            <div
              key={testimonial.id}
              className="bg-pink-50 rounded-2xl p-8 hover:shadow-lg transition duration-300"
            >

              {/* Star Rating */}
              <div className="text-yellow-500 text-xl mb-5">
                {"★".repeat(testimonial.rating)}
                <span className="text-gray-300">
                  {"★".repeat(5 - testimonial.rating)}
                </span>
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-relaxed mb-8">
                "{testimonial.review}"
              </p>

              {/* Customer Information */}
              <div className="flex items-center gap-4">

                <div className="w-12 h-12 rounded-full bg-pink-600 text-white flex items-center justify-center text-xl font-bold">
                  {testimonial.initial}
                </div>

                <div>
                  <h3 className="font-bold text-gray-800">
                    {testimonial.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {testimonial.role}
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Testimonials
