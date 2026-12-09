
import { Link } from "react-router-dom"

const Hero = () => {
  return (
    <section className="bg-[#F8F3ED] min-h-[600px] flex items-center px-6 md:px-16 py-16">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-[#A87970] uppercase tracking-[0.25em] font-semibold text-sm mb-5">
            Glow & Grace — Discover Your Natural Glow
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-[#453832] leading-tight mb-6">
            Beauty Begins
            <span className="block text-[#B77C78] italic">
              With You.
            </span>
          </h1>

          <p className="text-[#756761] text-lg leading-relaxed mb-9 max-w-lg">
            Discover beauty essentials that celebrate you.
            From everyday skincare to your favourite makeup,
            find everything you need to feel confident and radiant.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-[#A87970] text-white px-9 py-4 rounded-full font-medium hover:bg-[#8E625A] transition duration-300 shadow-sm"
          >
            Shop Now →
          </Link>
        </div>

        {/* Right Content */}
        <div className="relative min-h-[380px] md:min-h-[450px] bg-[#EDE2D7] rounded-[40px] flex items-center justify-center overflow-hidden">

          <div className="absolute w-72 h-72 bg-[#D8B9A8] rounded-full opacity-50 blur-2xl"></div>

          <div className="relative text-center p-8">
            <div className="w-52 h-52 md:w-64 md:h-64 rounded-full border border-[#B99A87] flex items-center justify-center mx-auto mb-6">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-full bg-[#F8F3ED] flex items-center justify-center shadow-lg">
                <span className="text-7xl">✿</span>
              </div>
            </div>

            <p className="text-[#76584E] uppercase tracking-[0.2em] text-sm font-semibold">
              Your Beauty, Your Glow
            </p>

            <p className="text-[#8B756A] text-sm mt-2">
              A little care goes a long way.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
