
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const About = () => {
  return (
    <>
      <Navbar />

      <section className="bg-pink-50 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            About Glow & Grace
          </h1>

          <p className="text-gray-600 leading-8">
            At Glow & Grace, we believe beauty is about confidence,
            self-care, and expressing your unique personality.
            Our goal is to make discovering beauty products simple
            and enjoyable.
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default About
