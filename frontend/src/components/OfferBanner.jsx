
const OfferBanner = () => {
  return (
    <section className="px-6 md:px-16 py-16 bg-white">

      <div className="max-w-7xl mx-auto">

        <div className="bg-gradient-to-r from-pink-600 to-rose-400 rounded-3xl p-10 md:p-16 text-white flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Left Content */}
          <div className="text-center md:text-left">

            <p className="uppercase tracking-widest text-pink-100 font-semibold mb-4">
              Special Offer
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              Get 20% OFF
            </h2>

            <p className="text-pink-50 text-lg mb-6">
              On your first beauty purchase.
              Discover your favorite beauty essentials today!
            </p>

            <button className="bg-white text-pink-600 px-8 py-3 rounded-full font-semibold hover:bg-pink-100 transition">
              Shop Now →
            </button>

          </div>

          {/* Right Content */}
          <div className="text-center">

            <div className="text-8xl md:text-9xl">
              💝
            </div>

            <p className="font-semibold text-xl mt-4">
              A Little Gift For You
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default OfferBanner
