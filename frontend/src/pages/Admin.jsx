
import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { getProducts } from "../services/productService"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

const Admin = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [ordersError, setOrdersError] = useState("")

  const initialForm = {
    name: "",
    description: "",
    price: "",
    oldPrice: "",
    category: "Skincare",
    image: "",
    stock: "",
  }

  const [formData, setFormData] = useState(initialForm)

  // Add or Update Product
  const handleSaveProduct = async (e) => {
    e.preventDefault()

    try {
      const url = editingId
        ? `${API_URL}/api/products/${editingId}`
        : `${API_URL}/api/products`

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          oldPrice: formData.oldPrice
            ? Number(formData.oldPrice)
            : undefined,
          stock: Number(formData.stock),
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to save product")
      }

      const data = await response.json()

      if (editingId) {
        setProducts((prev) =>
          prev.map((product) =>
            product._id === editingId ? data.product : product
          )
        )
        alert("Product updated successfully!")
      } else {
        setProducts((prev) => [...prev, data.product])
        alert("Product added successfully!")
      }

      setFormData(initialForm)
      setEditingId(null)
      setShowForm(false)
    } catch (error) {
      alert(error.message)
    }
  }

  // Edit Product
  const handleEditProduct = (product) => {
    setEditingId(product._id)

    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      oldPrice: product.oldPrice || "",
      category: product.category,
      image: product.image,
      stock: product.stock ?? 0,
    })

    setShowForm(true)
  }

  // Delete Product
  const handleDeleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(
        `${API_URL}/api/products/${id}`,
        { method: "DELETE" }
      )

      if (!response.ok) {
        throw new Error("Failed to delete product")
      }

      setProducts((prev) =>
        prev.filter((product) => product._id !== id)
      )

      alert("Product deleted successfully!")
    } catch (error) {
      alert(error.message)
    }
  }

  // Update Order Status
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(
        `${API_URL}/api/orders/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            orderStatus: newStatus,
          }),
        }
      )

      if (!response.ok) {
        throw new Error("Failed to update order status")
      }

      const data = await response.json()

      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? data.order : order
        )
      )

      alert("Order status updated successfully!")
    } catch (error) {
      alert(error.message)
    }
  }

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        setError("Could not load products.")
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Fetch Customer Orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(`${API_URL}/api/orders`)

        if (!response.ok) {
          throw new Error("Failed to load orders")
        }

        const data = await response.json()
        setOrders(data)
      } catch (err) {
        setOrdersError("Could not load customer orders.")
      } finally {
        setOrdersLoading(false)
      }
    }

    fetchOrders()
  }, [])

  return (
    <div className="min-h-screen bg-pink-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-pink-700 mb-2">
          Glow & Grace Admin Dashboard
        </h1>

        <p className="text-gray-600 mb-8">
          Manage your beauty store products and orders here.
        </p>

        {/* PRODUCTS SECTION */}
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4 gap-3">
            <h2 className="text-xl font-semibold">
              All Products ({products.length})
            </h2>

            <button
              onClick={() => {
                setFormData(initialForm)
                setEditingId(null)
                setShowForm(!showForm)
              }}
              className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700"
            >
              {showForm ? "Close Form" : "+ Add Product"}
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSaveProduct}
              className="bg-pink-50 p-6 rounded-xl mb-6 space-y-4"
            >
              <h3 className="text-lg font-bold text-pink-700">
                {editingId ? "Edit Product" : "Add New Product"}
              </h3>

              <input
                type="text"
                placeholder="Product Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="w-full border p-3 rounded-lg"
                required
              />

              <textarea
                placeholder="Product Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
                className="w-full border p-3 rounded-lg"
                required
              />

              <input
                type="number"
                placeholder="Price (NPR)"
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: e.target.value,
                  })
                }
                className="w-full border p-3 rounded-lg"
                required
              />

              <input
                type="number"
                placeholder="Old Price (NPR)"
                value={formData.oldPrice}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    oldPrice: e.target.value,
                  })
                }
                className="w-full border p-3 rounded-lg"
              />

              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value,
                  })
                }
                className="w-full border p-3 rounded-lg"
              >
                <option>Skincare</option>
                <option>Makeup</option>
                <option>Haircare</option>
                <option>Body Care</option>
              </select>

              <input
                type="url"
                placeholder="Product Image URL (Cloudinary)"
                value={formData.image}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    image: e.target.value,
                  })
                }
                className="w-full border p-3 rounded-lg"
                required
              />

              <input
                type="number"
                placeholder="Stock Quantity"
                value={formData.stock}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stock: e.target.value,
                  })
                }
                className="w-full border p-3 rounded-lg"
                required
              />

              <button
                type="submit"
                className="bg-pink-600 text-white px-6 py-3 rounded-lg"
              >
                {editingId ? "Update Product" : "Save Product"}
              </button>
            </form>
          )}

          {loading && <p>Loading products...</p>}

          {error && (
            <p className="text-red-500">{error}</p>
          )}

          {!loading &&
            !error &&
            products.map((product) => (
              <div
                key={product._id}
                className="flex flex-wrap items-center gap-4 border-b py-4"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold">
                    {product.name}
                  </h3>

                  <p className="text-gray-500">
                    {product.category}
                  </p>

                  <p className="text-pink-600 font-medium">
                    Rs. {product.price}
                  </p>

                  <p className="text-sm text-gray-600">
                    Stock: {product.stock} items
                  </p>
                </div>

                <button
                  onClick={() => handleEditProduct(product)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDeleteProduct(product._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            ))}

          {!loading && products.length === 0 && !error && (
            <p>No products found.</p>
          )}
        </div>

        {/* CUSTOMER ORDERS SECTION */}
        <div className="bg-white rounded-xl shadow p-6 mt-8">
          <h2 className="text-2xl font-bold text-pink-700 mb-6">
            Customer Orders ({orders.length})
          </h2>

          {ordersLoading && <p>Loading orders...</p>}

          {ordersError && (
            <p className="text-red-500">{ordersError}</p>
          )}

          {!ordersLoading &&
            !ordersError &&
            orders.length === 0 && (
              <p className="text-gray-500">
                No customer orders yet.
              </p>
            )}

          {!ordersLoading &&
            orders.map((order) => (
              <div
                key={order._id}
                className="border rounded-xl p-5 mb-5"
              >
                <div className="flex flex-wrap justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-bold text-lg">
                      {order.customerName}
                    </h3>

                    <p className="text-gray-500">{order.email}</p>
                    <p className="text-gray-500">{order.phone}</p>
                    <p className="text-gray-500">{order.address}</p>
                  </div>

                  <div>
                    <span className="font-semibold">
                      Order Status:
                    </span>

                    <p className="text-pink-600">
                      {order.orderStatus}
                    </p>
                  </div>
                </div>

                <h4 className="font-semibold mb-2">
                  Products:
                </h4>

                {(order.items || []).map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between border-b py-2 gap-3"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>

                    <span>
                      Rs. {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}

                <div className="flex justify-between font-bold text-lg mt-4">
                  <span>Total Amount</span>

                  <span>
                    Rs. {Number(order.totalAmount).toFixed(2)}
                  </span>
                </div>

                <div className="text-sm text-gray-600 mt-2 space-y-1">
                  <p>
                    Payment Method: {order.paymentMethod || "Cash on Delivery"}
                  </p>
                  <p>
                    Payment Status: {order.paymentStatus || "Not Required"}
                  </p>
                </div>

                <div className="mt-4">
                  <label className="block font-semibold mb-2">
                    Update Order Status
                  </label>

                  <select
                    value={order.orderStatus}
                    onChange={(e) =>
                      handleUpdateOrderStatus(
                        order._id,
                        e.target.value
                      )
                    }
                    className="border rounded-lg p-2 w-full md:w-64"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Admin
