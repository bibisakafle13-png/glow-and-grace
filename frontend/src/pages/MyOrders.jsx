
import { useEffect, useState } from "react"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

const formatPrice = (amount) => {
  return `Rs. ${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

const MyOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token")

        if (!token) {
          setError("Please log in to view your orders.")
          return
        }

        const response = await fetch(`${API_URL}/api/orders/my-orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch orders")
        }

        setOrders(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading your orders...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-pink-50 px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-pink-700 mb-8">
          My Orders
        </h1>

        {error && (
          <p className="text-red-600 text-center">{error}</p>
        )}

        {!error && orders.length === 0 && (
          <p className="text-gray-600 text-center">
            You haven't placed any orders yet.
          </p>
        )}

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-xl shadow p-6"
            >
              <div className="flex flex-wrap justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-bold text-lg">
                    Order #{order._id}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold">
                  {order.orderStatus}
                </span>
              </div>

              <div className="space-y-3">
                {(order.items || []).map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between border-b pb-3 gap-4"
                  >
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold">
                      {formatPrice(
                        Number(item.price) * Number(item.quantity)
                      )}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mt-4 font-bold">
                <span>Total</span>
                <span className="text-pink-700">
                  {formatPrice(order.totalAmount)}
                </span>
              </div>

              <div className="mt-4 pt-3 border-t text-sm text-gray-600 space-y-1">
                <p>
                  Payment Method: {order.paymentMethod || "Cash on Delivery"}
                </p>
                <p>
                  Payment Status: {order.paymentStatus || "Not Required"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MyOrders
