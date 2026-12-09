
const Newsletter = () => {
  return (
    <section className="py-20 px-6 md:px-16 bg-pink-50">

      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}
        <p className="text-pink-600 uppercase tracking-widest font-semibold mb-3">
          Stay Connected
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-5">
          Get Beauty Tips & Exclusive Offers
        </h2>

        <p className="text-gray-500 mb-8">
          Subscribe to our newsletter and receive updates about
          new arrivals, beauty tips and special discounts.
        </p>

        {/* Newsletter Form */}
        <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">

          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 px-6 py-4 rounded-full border border-pink-200 outline-none focus:ring-2 focus:ring-pink-400"
            required
          />

          <button
            type="submit"
            className="bg-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-pink-700 transition"
          >
            Subscribe
          </button>

        </form>

        <p className="text-xs text-gray-400 mt-5">
          By subscribing, you agree to receive our promotional emails.
        </p>

      </div>

    </section>
  )
}

export default Newsletter
