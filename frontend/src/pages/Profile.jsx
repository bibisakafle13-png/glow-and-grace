
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

const Profile = () => {
  const navigate = useNavigate()

  const [customer, setCustomer] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("customer")) || {}
    } catch {
      return {}
    }
  })

  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")
    setLoading(true)

    try {
      const token = localStorage.getItem("token")

      if (!token) {
        throw new Error("Please log in first.")
      }

      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: customer.name,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed")
      }

      setCustomer(data.customer)
      localStorage.setItem("customer", JSON.stringify(data.customer))

      setMessage("Profile updated successfully! 💗")
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-pink-50 px-6 py-12">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-pink-700 mb-8 text-center">
          My Profile
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={customer.name || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-pink-500"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={customer.email || ""}
              className="w-full border rounded-lg p-3 bg-gray-100"
              disabled
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-600 text-white py-3 rounded-full font-semibold hover:bg-pink-700 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save Profile"}
          </button>
        </form>

        {message && (
          <p className="text-pink-700 text-center mt-5">
            {message}
          </p>
        )}

        <button
          onClick={() => navigate("/")}
          className="w-full mt-4 text-gray-600 hover:text-pink-600"
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}

export default Profile
