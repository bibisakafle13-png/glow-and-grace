
import { useState } from "react"
import { useCart } from "../context/CartContext"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

const BeautyAssistant = () => {
  const { addToCart } = useCart()

  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [addedProducts, setAddedProducts] = useState([])

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi gorgeous! 💗 I'm your Glow & Grace Beauty Assistant. How can I help you today?",
      products: [],
    },
  ])

  const sendMessage = async (e) => {
    e.preventDefault()

    if (!message.trim() || loading) return

    const userMessage = message.trim()

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ])

    setMessage("")
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong")
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply,
          products: data.recommendedProducts || [],
        },
      ])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: error.message || "Sorry! Please try again later.",
          products: [],
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product) => {
    addToCart(product, 1)

    setAddedProducts((prev) =>
      prev.includes(product.id)
        ? prev
        : [...prev, product.id]
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 w-[340px] max-w-[calc(100vw-32px)] h-[450px] bg-white rounded-2xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden">
          <div className="bg-pink-600 text-white p-4 flex justify-between items-center">
            <div>
              <h2 className="font-bold text-lg">
                Glow & Grace AI 💗
              </h2>
              <p className="text-xs text-pink-100">
                Your personal beauty assistant
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-2xl"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-pink-50">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  item.role === "user"
                    ? "items-end"
                    : "items-start"
                }`}
              >
                <div
                  className={`max-w-[90%] p-3 rounded-xl text-sm whitespace-pre-wrap ${
                    item.role === "user"
                      ? "bg-pink-600 text-white"
                      : "bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  {item.text}
                </div>

                {item.products?.length > 0 && (
                  <div className="w-full space-y-3 mt-2">
                    {item.products.map((product) => {
                      const isAdded = addedProducts.includes(product.id)

                      return (
                        <div
                          key={product.id}
                          className="bg-white border border-pink-200 rounded-xl p-3 shadow-sm"
                        >
                          <div className="flex gap-3 items-center">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />

                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-sm text-gray-800">
                                {product.name}
                              </h3>

                              <p className="text-pink-600 font-bold text-sm">
                                Rs. {Number(product.price).toLocaleString("en-IN", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </p>

                              <p className="text-xs text-gray-500">
                                {product.stock} available
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => handleAddToCart(product)}
                            disabled={isAdded || product.stock < 1}
                            className="mt-3 w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg text-sm font-semibold disabled:bg-green-600"
                          >
                            {isAdded ? "Added to Cart ✓" : "Add to Cart"}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <p className="text-sm text-gray-500">
                Your beauty assistant is typing...
              </p>
            )}
          </div>

          <form
            onSubmit={sendMessage}
            className="p-3 flex gap-2 border-t"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 min-w-0 border rounded-full px-4 py-2 text-sm outline-pink-500"
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="bg-pink-600 text-white px-4 rounded-full disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-5 py-3 rounded-full shadow-lg"
      >
        <span>💬</span>
        <span className="font-semibold">Beauty AI</span>
      </button>
    </div>
  )
}

export default BeautyAssistant
