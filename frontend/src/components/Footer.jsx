
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Glow <span className="text-pink-400">& Grace</span>
            </h2>
            <p className="text-sm leading-7 text-gray-400">
              Discover beauty, confidence, and self-care with
              products made to help you feel your best every day.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li><a href="/" className="hover:text-pink-400">Home</a></li>
              <li><a href="/shop" className="hover:text-pink-400">Shop</a></li>
              <li><a href="/categories" className="hover:text-pink-400">Categories</a></li>
              <li><a href="/about" className="hover:text-pink-400">About Us</a></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Customer Support
            </h3>
            <ul className="space-y-3 text-sm">
              <li><a href="/contact" className="hover:text-pink-400">Contact Us</a></li>
              <li><a href="/faq" className="hover:text-pink-400">FAQs</a></li>
              <li><a href="/shipping" className="hover:text-pink-400">Shipping Policy</a></li>
              <li><a href="/returns" className="hover:text-pink-400">Return Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Email: support@glowandgrace.com</li>
              <li>Phone: +977 9800000000</li>
              <li>Location: Nepal</li>
            </ul>
            <div className="flex gap-4 mt-5">
              <a href="#" className="hover:text-pink-400">Instagram</a>
              <a href="#" className="hover:text-pink-400">Facebook</a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Glow & Grace. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
